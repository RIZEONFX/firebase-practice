import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, googleProvider } from '../firebase';
import { signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import useAuthUser from '../hooks/useAuthUser';

function Login(){
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const user = useAuthUser();
  
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("")
    try {
      await signInWithEmailAndPassword(auth, email, password);
      redirect();
    } catch(err) {
      setError(err.message)
    }
  }
  
  const handleGoogleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await signInWithPopup(auth, googleProvider);
      console.log("akun berhasil di buat")
      console.log(res)
    } catch(err){
      alert(err.message)
    }
  }
  
  function redirect(){
    if(!user) return
    navigate(`/profile/${user.uid}`)
  }
  
  return (
    <div className="w-full h-dvh grid content-center">
      <div>
        <form id="loginForm" onSubmit={handleLogin} className="flex flex-wrap justify-center">
          <h2 className="font-bold text-2xl m-4">Welcome back to Azurec</h2>
          <label htmlFor="email" className="w-4/5 text-left text-md">Email</label>
          <input id="email" onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter your email" required
           className="w-4/5 bg-slate-100 p-2 m-1 rounded-lg"
          />
          <label htmlFor="password" className="w-4/5 text-left text-md">Password</label>
          <input id="password" onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Enter your password" required minLength={6}
           className="w-4/5 bg-slate-100 p-2 m-1 rounded-lg"
          />
          <p className="w-4/5 text-sm text-left font-medium text-red-700">{error}</p>
          <button type="submit" 
            className="w-4/5 bg-black text-white p-2 m-1 rounded-lg"
          >Login</button>
        </form>
      </div>
      <div>
        <p className="w-full">OR</p>
        <button onClick={handleGoogleLogin}
          className="w-4/5 shadow-[0_0_4px_rgba(0,0,0,0.4)] p-2 m-1 rounded-lg"
        >Continue with Google</button>
        <p className="m-2">Don't have any Account? <Link to='/sign-up' className="font-bold">SignUp here</Link></p>
      </div>
    </div>
  )
}

export default Login;