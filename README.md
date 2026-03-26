# 💬 QuickChat - Real-Time Chat Application

A full-stack real-time chat application built using the **MERN stack** with **Socket.IO** for instant messaging. Users can authenticate, create profiles, and chat with others in real-time.

---

## 🛠️ Tech Stack

### 🔧 Backend

- Node.js
- Express.js
- MongoDB + Mongoose
- Socket.IO
- JWT (jsonwebtoken)
- bcryptjs
- Cloudinary
- CORS

### Frontend
- React
- Tailwind CSS
- Axios
- Socket.IO(Client)


## 🚀 Features

- 🔐 **Authentication & Authorization**
  - JWT-based login & signup
  - Secure token storage
  - Protected routes

- 👤 **User Profile**
  - Create & update profile
  - Upload profile picture (Cloudinary)
  - Add bio and personal details

- 💬 **Real-Time Chat**
  - One-to-one messaging
  - Instant message delivery using Socket.IO
  - Online/offline user status

- 🟢 **Live User Tracking**
  - Shows currently online users
  - Real-time updates on connect/disconnect

- 📩 **Unseen Messages**
  - Tracks unread messages per user

- 🖼️ **Media Support**
  - Send images in chat
  - Cloudinary integration for storage

- 🎨 **Modern UI**
  - Responsive design
  - Tailwind CSS styling

---

### 🔧 Installation

```bash
git clone https://github.com/Mohak0325/quick-chat.git
cd chat-app
```

```bash
cd server
npm install
# Create .env file with the variables listed below
npm run dev
```

```bash
cd client
npm install
npm run dev
```

### 🔐 Environment Variables

### 🗄️ Backend .env

- PORT=5000
- MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/chat-app
- JWT_SECRET=your_jwt_secret
- CLOUDINARY_NAME=your_cloud_name
- CLOUDINARY_API_KEY=your_api_key
- CLOUDINARY_API_SECRET=your_api_secret

### Screenshots
![Login](./assets/screenshot/Login.png)
![Home](./assets/screenshot/Home.png)
![Profile](./assets/screenshot/Profile.png)