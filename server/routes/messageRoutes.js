import express from 'express';
import { protectRoute } from '../middleware/auth.js';
import { getMessages, getUsersForChat, markMessagesAsSeen, sendMessage } from '../controllers/messageController.js';

const messageRouter = express.Router();

messageRouter.get('/users', protectRoute, getUsersForChat);
messageRouter.get('/:id', protectRoute, getMessages);
messageRouter.put('/mark-seen/:id', protectRoute, markMessagesAsSeen);
messageRouter.post('/send/:id' , protectRoute, sendMessage);

export default messageRouter;