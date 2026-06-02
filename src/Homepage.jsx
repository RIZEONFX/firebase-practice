import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { auth, db } from "./firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore"; 


function Homepage(){
  const [user, setUser] = useState("");
  const [username, setUsername] = useState("");
  const [error, setError] = useState("")
  
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    })
    return () => unsub();
  }, [])
  
  useEffect(() => {
    if(user){
      console.log(user)
      getData();
    } else {
      console.log("belum login/sign up")
    }
  }, [user])
  
  async function getData(){
    const docRef = doc(db, "users", user.uid)
    const docSnap = await getDoc(docRef);
    if(docSnap.exists()){
      const userData = docSnap.data(); 
      console.log(userData)
      setUsername(userData.nickname);
    }
  }
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await setDoc(doc(db, "users", user.uid), {
        nickname: username,
      })
      window.alert("succefull send data");
    } catch(err){
      setError(err.message);
    }
  }
  
  if(user){
    return (
      <div>
        <h1>Yokoso {user.displayName ? user.displayName : user.email }</h1>
        <p>Username: {username} </p>
        <form onSubmit={handleSubmit}>
           <input onChange={(e) => setUsername(e.target.value)} className="bg-slate-100 p-1 m-1 rounded" type="text" placeholder="Add your username here.." required/>
           <br />
           <button className="p-0.5 w-36 m-1 rounded bg-black text-white" type="submit">Submit</button>
        </form>
        <p>{error}</p>
        <button onClick={() => signOut(auth)}>Logout</button>
      </div>
    )
  } else {
    return (
      <div>
        <h1>Yokoso bro</h1>
        <Link to='/sign-up'>Get started</Link>
      </div>
    )
  }
}

export default Homepage;