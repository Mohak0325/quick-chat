import cloudinary from "../lib/cloudinary.js";
import { generateToken } from "../lib/utils.js";
import validator from "validator"
import User from "../models/User.js";
import bcrypt from "bcryptjs";

export const signup = async (req, res) => {
    const { email, password, fullName, bio } = req.body;

    try{
        if(!email || !password || !fullName || !bio){ 
            return res.status(400).json({ message: "All fields are required" });
        }
        if(!validator.isEmail(email)) {
            throw new Error('Invalid email format');
        }
        const existingUser = await User.findOne({ email });
        if(existingUser){
            return res.json({ success: false, message: "Email already in use" });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = new User({ email, password: hashedPassword, fullName, bio });
        await user.save();

        const token = generateToken(user._id);
        return res.status(201).json({ success: true, message: "User registered successfully", user, token });
    }
    catch (error) {
        console.error("Error in signup:", error.message);
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const login = async (req,res) => {
    const { email, password } = req.body;
    try{
        if(!email || !password){
            return res.status(400).json({ message: "Email and password are required" });
        }
        if(!validator.isEmail(email)) {
            throw new Error('Invalid email format');
        }
        
        const user = await User.findOne({ email });
        if(!user){
            return res.status(400).json({ success: false, message: "Invalid email or password" });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(400).json({ success: false, message: "Invalid email or password" });
        }

        const token = generateToken(user._id);
        return res.status(200).json({ success: true, message: "Login successful", user, token });

    }
    catch (error) {
        console.error("Error in login:", error.message);
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const checkAuth = async (req,res) => {
    res.json({ success: true, message: "Authenticated", user: req.user });
}

export const updateProfile = async (req,res) => {
    const { fullName, bio, profilePic } = req.body;
    try{
        const userId = req.user._id;
        let updatedUser;

        if(!profilePic) {
            updatedUser = await User.findByIdAndUpdate(userId, { fullName, bio }, { new: true });
        }
        else {
            const upload = await cloudinary.uploader.upload(profilePic);
            updatedUser = await User.findByIdAndUpdate(userId, { fullName, bio, profilePic: upload.secure_url }, { new: true });
        }
        if(!updatedUser){
            return res.status(404).json({ success: false, message: "User not found" });
        }
        return res.status(200).json({ success: true, message: "Profile updated successfully", user: updatedUser });

    }
    catch (error){
        console.error("Error in updateProfile:", error.message);
        return res.status(500).json({ success: false, message: error.message });
    }
}