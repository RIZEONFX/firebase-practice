import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { auth, googleProvider} from '../firebase';
import { createUserWithEmailAndPassword, signInWithPopup } from "firebase/auth";

function SignUp(){
  const navigate = useNavigate();
  
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [matchingPassword, setMatchingPassword] = useState("");
  
  const handleRegister = async (e) => {
    e.preventDefault();
    if(password == confirmPassword){
      setMatchingPassword("");
      try {
        await createUserWithEmailAndPassword(auth, email, password);
        navigate('/setup')
       // window.alert("akun berhasil di buat!");
      } catch(err){
        setMatchingPassword(err.message);
      }
    } else {
      setMatchingPassword("Password isn't matching")
    }
  }
  
  const handleGoogleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await signInWithPopup(auth, googleProvider)
      console.log("akun berhasil di buat")
      console.log(res)
      navigate('/setup')
    } catch(err){
      console.log(err)
    }
  }
  
  return (
    <div className="w-full h-dvh grid content-center">
      <div>
        <form id="signUpForm" onSubmit={handleRegister} className="flex flex-wrap justify-center">
          <h2 className="font-bold text-2xl m-4">Welcome to Azurec</h2>
          <label htmlFor="email" className="w-4/5 text-left text-md">Email</label>
          <input id="email" onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Enter your email" required
           className="w-4/5 bg-slate-100 p-2 m-1 rounded-lg"
          />
          <label htmlFor="password" className="w-4/5 text-left text-md">Password</label>
          <input id="password" onChange={(e) => setPassword(e.target.value)} type="password" placeholder="Enter your password" required minLength={6}
           className="w-4/5 bg-slate-100 p-2 m-1 rounded-lg"
          />
          <label htmlFor="confirmPassword" className="w-4/5 text-left text-md">Confirm Password</label>
          <input id="confirmPassword" onChange={(e) => setConfirmPassword(e.target.value)} type="password" placeholder="Confirm your password" required minLength={6}
           className="w-4/5 bg-slate-100 p-2 m-1 rounded-lg"
          />
          <p className="w-4/5 text-sm text-left font-medium text-red-700">{matchingPassword}</p>
          <button type="submit" 
            className="w-4/5 bg-black text-white p-2 m-1 rounded-lg"
          >Create Account</button>
        </form>
      </div>
      <div>
        <p className="w-full">OR</p>
        <button onClick={handleGoogleLogin}
          className="w-4/5 shadow-[0_0_4px_rgba(0,0,0,0.4)] p-2 m-1 rounded-lg"
        >Continue with Google</button>
        <p className="m-2">Already have an Account? <Link to='/login' className="font-bold">Login here</Link></p>
      </div>
    </div>
  )
}

export default SignUp;