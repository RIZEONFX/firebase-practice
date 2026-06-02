import defaultPfp from '../assets/default-pfp.jpg';
import useAuthUser from '../hooks/useAuthUser';
import useUploadStore from '../store/useUploadStore';
import { db } from '../firebase'; 
import { doc, getDoc } from 'firebase/firestore'; 
import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const BottomNav = () => {
  const currentUser = useAuthUser()
  const navigate = useNavigate();
  const location = useLocation();
  const fileInputRef = useRef();
  const setFile = useUploadStore(state => state.setFile)
  const [pfp, setPfp] = useState(null);
  
  useEffect(() => {
    console.log("get")
    if(!currentUser) return;
    getData();
  }, [currentUser])
  
  async function getData(){
    try {
      const docRef = doc(db, "users", currentUser.uid);
      const docSnap = await getDoc(docRef);
      if(docSnap.exists()){
        setPfp(docSnap.data().pfp)
      } 
    } catch(err){
      return null
    }
  }
  
  const handleSelect = (e) => {
    const file = e.target.files[0];
    if(!file) return
    setFile(file)
    navigate('/upload')
  }
  
  //const pfpNavStyle = ;
  
  if(currentUser){
    return (
      <nav className="w-full absolute shadow-[0_0_3px_rgba(0,0,0,0.3)] bottom-0 p-1 bg-white">
        <ul className="flex justify-around items-center">
          <li>
            <svg className="block mx-auto" xmlns="http://www.w3.org/2000/svg" height="32px" viewBox="0 -960 960 960" width="32px" fill="#121212"><path d="M480-480q81 0 169-16.5T800-540v400q-60 27-146 43.5T480-80q-88 0-174-16.5T160-140v-400q63 27 151 43.5T480-480Zm240 280v-230q-50 14-115.5 22T480-400q-59 0-124.5-8T240-430v230q50 18 115 29t125 11q60 0 125-11t115-29ZM480-880q66 0 113 47t47 113q0 66-47 113t-113 47q-66 0-113-47t-47-113q0-66 47-113t113-47Zm0 240q33 0 56.5-23.5T560-720q0-33-23.5-56.5T480-800q-33 0-56.5 23.5T400-720q0 33 23.5 56.5T480-640Zm0-80Zm0 425Z"/></svg>
            <p className="text-sm text-slate-600">Feed</p>
          </li>
          <li className="h-9 w-9">
            <input 
              ref={fileInputRef}
              type="file"
              accept="image/*, video/*"
              hidden
              onChange={handleSelect}
            />
            <button onClick={() => fileInputRef.current.click()} className="inline-block text-3xl bg-black text-white rounded-full h-9 w-9 aspect-square relative bottom-1">+</button>
          </li>
          <li onClick={() => navigate(`/profile/${currentUser.uid}`)}>
            <img src={pfp ? pfp : defaultPfp} className={`rounded-full block mx-auto ${location.pathname == `/profile/${currentUser.uid}` ? "outline-2 outline-offset-1 h-[28px] w-[28px] my-[2px]" : "h-[32px] w-[32px]" } `}/>
            <p className="text-sm text-slate-600">Profile</p>
          </li>
        </ul>
      </nav>
    )
  }
}

export default BottomNav;