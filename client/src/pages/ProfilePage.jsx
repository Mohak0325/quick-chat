import React, { useContext, useState } from 'react'
import assets from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const ProfilePage = ({}) => {

  const {authUser , updateProfile} = useContext(AuthContext);

  const [selectedImage , setSelectedImg] = useState(null);
  const [name , setName] = useState(authUser.fullName);
  const [bio , setBio] = useState(authUser.bio);
  const navigate = useNavigate();

  const handleSubmit = async(e) => {
    e.preventDefault();
    if(!selectedImage) {
      await updateProfile({fullName:name , bio});
      navigate('/');
      return;
    }
    const reader = new FileReader();
    reader.readAsDataURL(selectedImage);
    reader.onload = async () => {
      const base64Image = reader.result;
      await updateProfile({profilePic:base64Image, fullName:name, bio});
      navigate('/');
    }

  }
  return (
    <div className='min-h-screen flex items-center justify-center'>
      <div className='w-5/6 max-w-2xl backdrop-blur-2xl text-gray-300 border-2 border-gray-600 flex items-center justify-between max-sm:flex-col-reverse rounded-lg'>
        <form className='flex flex-col gap-5 p-10 flex-1' onSubmit={handleSubmit}>
          <h3 className='text-lg '>Profile Details</h3>
          <label htmlFor='avatar' className='flex items-center cursor-pointer gap-3'>
            <input 
            onChange={(e) => setSelectedImg(e.target.files[0])}
            type='file' 
            id='avatar' 
            className='hidden' 
            accept='.png, .jpg, .jpeg'/>
            <img 
            src={selectedImage ? URL.createObjectURL(selectedImage): assets.avatar_icon} 
            alt='Avatar'
            className={`w-12 h-12 ${selectedImage && 'rounded-full'}`}/>
            upload profile picture
          </label>
          <input 
          type='text' 
          required 
          placeholder='Your Name'
          value={name}
          onChange={(e) => setName(e.target.value)}
          className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500'
          />
          <textarea
          placeholder='Your Bio'
          value={bio}
          onChange={(e) => setBio(e.target.value)}
          rows={4}
          required
          className='p-2 border border-gray-500 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500'
          />
          <button 
          type='submit'
          className='bg-linear-to-r from-purple-400 to-violet-600 text-white p-2 rounded-full text-lg cursor-pointer'>Save Changes</button>
        </form>
        <img 
        src={ authUser?.profilePic || assets.logo_icon} 
        alt="Profile Picture"
        className={`max-w-44 aspect-square rounded-full mx-10 max-sm:mt-10 ${selectedImage && 'rounded-full'}`}
        />
      </div>
    </div>
  )
}

export default ProfilePage
