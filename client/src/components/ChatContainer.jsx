import React, { useEffect, useRef, useState } from 'react'
import assets, { messagesDummyData } from '../assets/assets'
import { formatMessageTime } from '../lib/utils';
import { useContext } from 'react';
import { ChatContext } from '../context/ChatContext';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';

const ChatContainer = () => {

  const { messages, selectedUser, setSelectedUser, sendMessage, getMessages } = useContext(ChatContext);
  const { authUser, onlineUsers } = useContext(AuthContext);

  const [input, setInput] = useState('');

  const scrollEnd = useRef(null);

  // Handle sneding a message
  const handleSendMessage = async (e) => {
    e.preventDefault();
    if(input.trim() === '') return null;
    await sendMessage({text:input.trim()});
    setInput(""); 
  }

  // Handle sending a image
  const handleSendImage = async (e) => {
    const file = e.target.files[0];

    if(!file || !file.type.startsWith('image/')) {
      toast.error("Select an image file");
      return;
    }

    const reader = new FileReader();
    reader.onload = async () => {
      await sendMessage({image: reader.result});
      e.target.value = "";
    }
    reader.readAsDataURL(file);
  }

  useEffect(() => {
    if(selectedUser) {
      getMessages(selectedUser._id);
    }
  },[selectedUser])

  useEffect(() => {
    if(scrollEnd.current && messages) {
      scrollEnd.current.scrollIntoView({behavior: 'smooth'})
    }
  },[messages])

  return selectedUser ? (
    <div className='h-full overflow-scroll relative backdrop-blur-lg'>
      {/* Header */}
      <div className='flex items-center gap-3 py-3 mx-4 border-b border-stone-500'>
        <img 
        src={selectedUser.profilePic || assets.avatar_icon} 
        alt="Avatar" 
        className='w-10 h-10 rounded-full object-cover object-top' />
        <p className='flex-1 text-lg text-white flex items-center gap-2'>
          {selectedUser.fullName}
          {
              onlineUsers.includes(selectedUser._id) 
              && <span className='w-2 h-2 rounded-full bg-green-500'></span>
          }
        </p>
        <img 
        onClick={() => setSelectedUser(null)}
        src={assets.arrow_icon} 
        alt="Arrow" 
        className='md:hidden max-w-7 cursor-pointer'/>
        <img 
        src={assets.help_icon} 
        alt="Help" 
        className='max-w-5 max-md:hidden cursor-pointer'/>
      </div>
      {/* Chat area */}
      <div className='flex flex-col h-[calc(100%-120px)] overflow-y-scroll p-3 pb-6'>
        {messages?.map((message, index) => (
          <div 
          key={index} 
          className={`flex items-end gap-2 justify-end ${message?.senderId !== authUser._id && 'flex-row-reverse'}`}>
            {message?.image ? ( 
               <img 
                src={message.image}
                alt="Message Image"
                className='max-w-57.5 border border-gray-700 rounded-lg overflow-hidden mb-8'/>
            ) : (
              <p className={`max-w-57.5 mb-8 bg-violet-500/30
              md:text-sm font-light break-all text-white p-2 rounded-lg ${message?.senderId === authUser._id ? 'rounded-br-none' : 'rounded-bl-none'}`}>
                {message.text || ''}
              </p>
            )}
            <div className='text-center text-xs shrink-0'>
              <img 
              src={message?.senderId === authUser._id ? authUser?.profilePic || assets.avatar_icon : selectedUser?.profilePic || assets.avatar_icon} 
              alt="Profile" 
              className='w-7 h-7 rounded-full object-cover object-top mx-auto'/>
              <p className='text-gray-500'>
                {message?.createdAt ? formatMessageTime(message.createdAt) : ""}
              </p>
            </div>
          </div>
        ))}
        <div ref={scrollEnd}></div>
      </div>
      {/* Input area */}
      <div className='absolute bottom-0 left-0 right-0 flex items-center gap-3 p-3'>
        <div className='flex-1 flex items-center bg-gray-100/12 px-3 rounded-full'>
          <input 
          onChange={(e) => setInput(e.target.value)}
          value={input}
          onKeyDown={(e) =>e.key === "Enter" ? handleSendMessage(e) : null}
          type="text" 
          placeholder='Type a message' 
          className='flex-1 text-sm p-3 border-none text-white placeholder-gray-400 rounded-lg outline-none'/>
          <input 
          onChange={handleSendImage}
          type="file" 
          id='image' 
          accept='image/png, image.jpg' 
          hidden/>
          <label 
          htmlFor='image'>
            <img 
            src={assets.gallery_icon} 
            alt="Gallery" 
            className='w-5 mr-2 cursor-pointer'/>
            </label>
        </div>
        <img 
        onClick={handleSendMessage}
        src={assets.send_button} 
        alt="Send" 
        className='w-7 cursor-pointer'/>
      </div>
    </div>
  ) : (
    <div className='flex flex-col items-center justify-center gap-2 text-gray-500 bg-white/10 max-md:hidden'>
      <img 
      src={assets.logo_icon} 
      alt="Logo" 
      className='max-w-16' />
      <p className='text-lg font-medium text-white'>Chat anytime, anywhere</p>
    </div>
  )
}

export default ChatContainer
