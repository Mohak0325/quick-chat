import Message from "../models/Message.js";
import User from "../models/User.js";
import cloudinary from "../lib/cloudinary.js";
import { io , userSocketMap } from "../server.js";

// Total number of users for chat except the logged in user, along with count of unseen messages from each user
export const getUsersForChat = async (req, res) => {
    try{
        const userId = req.user._id;
        const filteredUsers = await User.find({ _id: { $ne: userId } }).select("-password");

        // Count number of unseen messages for each user
        const unseenMessages = {};
        const promises = filteredUsers.map(async (user) => {
            const messages = await Message.find({ senderId: user._id, receiverId: userId, seen: false });
            if(messages.length > 0){
                unseenMessages[user._id] = messages.length;
            }
        })

        await Promise.all(promises);

        return res.status(200).json({ success: true, users: filteredUsers, unseenMessages });
    }
    catch (error) {
        console.error("Error in getUsersForChat:", error.message);
        return res.status(500).json({ success: false, message: error.message });
    }
}

// Get all messages between logged in user and selected user, also mark all messages from selected user as seen
export const getMessages = async (req, res) => {
    try {
        const {id : selectedUserId} = req.params;
        const myId = req.user._id;

        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: selectedUserId },
                { senderId: selectedUserId, receiverId: myId }
            ]
        }).sort({ createdAt: 1 });

        await Message.updateMany({ senderId: selectedUserId, receiverId: myId }, {  seen: true });
        return res.status(200).json({ success: true, messages });

    } catch (error) {
        console.error("Error in getMessages:", error.message);
        return res.status(500).json({ success: false, message: error.message });
    }
}

// Mark all messages from selected user as seen
export const markMessagesAsSeen = async (req, res) => {
    try {
        const {id} = req.params;
        await Message.findByIdAndUpdate(id , { seen: true });
        return res.status(200).json({ success: true, message: "Messages marked as seen" });
    } catch (error) {
        console.error("Error in markMessagesAsSeen:", error.message);
        return res.status(500).json({ success: false, message: error.message });
    }
}

// Send message from logged in user to selected user
export const sendMessage = async (req, res) => {
    try {
        const {text , image} = req.body;

        const senderId = req.user._id;
        const receiverId = req.params.id;

        let imageUrl;

        if(image){
            const upload = await cloudinary.uploader.upload(image);
            imageUrl = upload.secure_url;
        }
        const newMessage = new Message({
            senderId,
            receiverId,
            text,
            image: imageUrl
        });
        await newMessage.save();

        // Emit real-time event to receiver if they are online
        const receiverSocketId = userSocketMap[receiverId];
        if(receiverSocketId){
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }
        return res.status(201).json({ success: true, message: "Message sent successfully", newMessage });

    } catch (error) {
        console.error("Error in sendMessage:", error.message);
        return res.status(500).json({ success: false, message: error.message });
    }
}

