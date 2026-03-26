import { createContext, useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { io } from "socket.io-client";
const backendUrl = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

axios.defaults.baseURL = backendUrl;

export const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [authUser, setAuthUser] = useState(null);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [socket, setSocket] = useState(null);

  // Check authentication status 
  const checkAuth = async () => {
    try {
      const { data } = await axios.get("/api/auth/check-auth");
      if (data?.success) {
        setAuthUser(data.user);
        connectSocket(data.user);
      }
    } catch (error) {
      if (error.response?.status === 401) {
        setAuthUser(null);
        return;
      }
      toast.error(
        error.message || "Authentication check failed",
      );
    }
  };

  // Login function to authenticate user and set token
  const login = async(state , credentials) => {
    try {
        const { data } = await axios.post(`/api/auth/${state}`, credentials);
        if(data?.success){
            setAuthUser(data.user);
            connectSocket(data.user);
            axios.defaults.headers.common["token"] = data.token;
            setToken(data.token);
            localStorage.setItem("token", data.token);
            toast.success(data.message);
            return true;
        } else {
            toast.error(data.message || "Login failed");
        }
    } catch (error) {
        toast.error(
            error.message || "Login failed",
        );
    }
  }

  // Logout function to clear authentication data and disconnect socket
  const logout = async() => {
    setToken(null);
    setAuthUser(null);
    localStorage.removeItem("token");
    setOnlineUsers([]);
    axios.defaults.headers.common["token"] = null;
    toast.success("Logged out successfully");
    if (socket) {
      socket.disconnect();
      setSocket(null);
    }
  };

  // Update user profile function to update user data and notify server
  const updateProfile = async (body) => {
    try{
        const { data } = await axios.put("/api/auth/update-profile", body);
        if(data?.success){
            setAuthUser(data.user);
            toast.success(data.message || "Profile updated successfully");
        } else {
            toast.error(data.message || "Profile update failed");
        }
    } catch(error){
        toast.error(error.message || "Profile update failed");
    }
  }

  // Connect to Socket.IO server and listen for online users
  const connectSocket = (userData) => {
    if(!userData || socket?.connected) return;
    const newSocket = io(backendUrl, {
      query: { userId: userData._id },
    });
    newSocket.connect();
    setSocket(newSocket);

    newSocket.on("getOnlineUsers", (userIds) => {
        setOnlineUsers(userIds);
    });
  }

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common["token"] = token;
    }
    checkAuth();
  }, []);

  const value = {
    axios,
    token,
    authUser,
    onlineUsers,
    socket,
    login,
    logout,
    updateProfile,
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
