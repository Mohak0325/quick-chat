import { useContext, useEffect, useState } from 'react'
import assets from '../assets/assets'
import { AuthContext } from '../context/AuthContext';

const LoginPage = () => {
  const [currState, setCurrState] = useState('Signup');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [bio , setBio] = useState('');
  const [isDataSubmitted, setIsDataSubmitted] = useState(false);

  const { login } = useContext(AuthContext);


  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if(currState === 'Signup' && !isDataSubmitted) {
      setIsDataSubmitted(true);
      return;
    }
    const success = await login(currState === "Signup" ? 'signup' : 'login' , { fullName, email, password, bio });

    if(success) {
      setFullName('');
      setEmail('');
      setPassword('');
      setBio('');
    }

  }
  return (
    <div className='min-h-screen flex items-center justify-center gap-8 sm:justify-evenly max-sm:flex-col backdrop-blur-2xl'>
      {/* Left Side */}
      <img src={assets.logo_big} alt="Logo" className='w-[min(40vw,380px)]' />

      {/* Right Side */}
      <form onSubmit={onSubmitHandler} className='border-2 bg-white/8 text-white border-gray-500 rounded-lg shadow-lg p-10 
      flex flex-col gap-6 min-w-105 max-sm:min-w-[90vw]'>
        <h2 className='text-2xl font-medium flex justify-betweeen text-center'>
          {currState}
          {isDataSubmitted && <img 
          src={assets.arrow_icon} 
          alt="Arrow Icon" 
          className='w-5 cursor-pointer'
          onClick={() => setIsDataSubmitted(false)}
          />}
          
          </h2>

          {currState === 'Signup' && !isDataSubmitted && (
            <input 
              onChange={(e) => setFullName(e.target.value)}
              value={fullName}
              type="text" 
              placeholder='Username' 
              required 
              className='p-2 border border-gray-500 rounded-md focus:outline-none' />
          )}

          {!isDataSubmitted && (
            <>
            <input 
              onChange={(e) => setEmail(e.target.value)}
              value={email}
              type="email" 
              placeholder='Email' 
              required 
              className='p-2 border border-gray-500 rounded-md focus:outline-none focus-ring-2 focus:ring-indigo-500' />
            <input 
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              type="password" 
              placeholder='Password' 
              required 
              className='p-2 border border-gray-500 rounded-md focus:outline-none focus-ring-2 focus:ring-indigo-500' />
            </>
          )}
          {currState === 'Signup' && isDataSubmitted && (
            <textarea 
            onChange={(e) => setBio(e.target.value)}
            value={bio}
            type="text" 
            rows={4}
            placeholder='Bio...' 
            className='p-2 border border-gray-500 rounded-md focus:outline-none focus-ring-2 focus:ring-indigo-500'>
            </textarea>
          )}

          <button 
          type='submit'
          className='py-3 bg-linear-to-r from-purple-400 to-violet-600 text-white rounded-md cursor-pointer'>
            {currState === 'Signup' ? "Create Account" : "Login Now"}
          </button>

          <div className='flex flex-col gap-2'>
            {currState === 'Signup' ? (
              <p className='text-sm text-gray-600'>
                Already have an account? <span className='font-medium 
                text-violet-500 cursor-pointer' onClick={() => {setCurrState('Login'); setIsDataSubmitted(false)}}>Login here</span>
              </p>
            ) : (
              <p className='text-sm text-gray-600'>
                Create an account? <span className='font-medium text-violet-500 cursor-pointer' onClick={() => setCurrState('Signup')}>Signup here</span>
              </p>
            )}
          </div>

      </form>
    </div>
  )
}

export default LoginPage
