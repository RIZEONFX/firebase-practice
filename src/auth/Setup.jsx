import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import defaultPfp from '../assets/default-pfp.jpg';
import defaultBanner from '../assets/default-banner.png';
import useAuthUser from '../hooks/useAuthUser';
import { doc, getDocs, getDoc, setDoc, collection, where, query, deleteDoc} from "firebase/firestore";
import { db } from "../firebase";
import axios from 'axios';

function Setup(){
  const user = useAuthUser();
  const navigate = useNavigate();
  
  const [load, setLoad] = useState(false)
  
  const [pfpURL, setPfpURL] = useState(defaultPfp);
  const [pfpFile, setPfpFile] = useState(null);
  const [bannerURL, setBannerURL] = useState(defaultBanner);
  const [bannerFile, setBannerFile] = useState(null);
  const [formData, setFormData] = useState({
    username: "",
    handle: "",
    about: "",
    pfp: "",
    banner: ""
  })
  
  async function getData(){
    setLoad(true)
    try {
       const docRef = doc(db, "users", user.uid);
       const docSnap = await getDoc(docRef);
       if(docSnap.exists()){
         const data = docSnap.data();
         setFormData(prev => ({
           ...prev,
           ["username"]: data.username ? data.username : "",
           ["handle"]: data.handle ? data.handle.replace(/@/g, "") : "",
           ["about"]: data.about ? data.about : "",
           ["pfp"]: data.pfp ? data.pfp : "",
           ["banner"]: data.banner ? data.banner : "",
         }))
         if(data.pfp){ 
           setPfpURL(data.pfp)
         }
         if(data.banner){ 
           setBannerURL(data.banner)
         }
       } 
    } catch(err) {
       window.alert(err)
    } finally {
      setLoad(false)
    }
  }
  
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    const cleaned = value.replace(/@/g, "")
    
    setFormData(prev => ({
      ...prev,
      [name]: cleaned
    }))
  }
  
  // mengirim data ke firebase
  const handleForm = async (e) => {
    e.preventDefault();
    const finalData = { ...formData };
    finalData.handle = "@" + formData.handle;
    try{
      if(pfpFile){
        const res = await axios.post("https://api.cloudinary.com/v1_1/dropplk9o/image/upload", pfpFile);
        finalData.pfp = res.data.secure_url;
      }
      if(bannerFile){
        const res = await axios.post("https://api.cloudinary.com/v1_1/dropplk9o/image/upload", bannerFile);
        finalData.banner = res.data.secure_url;
      }
      
      await setDoc(doc(db, "users", user.uid), finalData)
      //cari handles yang memiliki uid sama
      const q = query(
        collection(db, "handles"),
        where("uid", "==", user.uid)
      )
      
      const querySnapshot = await getDocs(q);
      //menghapus handles sebelumnya
      querySnapshot.forEach(async (d) => {
        await deleteDoc(d.ref);
      })
      //menambahkan uid baru
      await setDoc(doc(db, "handles", finalData.handle), {
        uid: user.uid
      })
      console.log(finalData)
    //  window.alert("berhasil mengirim data");
      navigate(`/profile/${user.uid}`)
    } catch (err){
      window.alert(err.message);
    }
  }
  
  const addPfp = (e) => {
    console.log("change")
    const file = e.target.files[0];
    const url = URL.createObjectURL(file);
    const fd = new FormData();
    fd.set("file", file)
    fd.set("upload_preset", "profile-pictures")
    setPfpFile(fd)
    setPfpURL(url);
  }
  
  const addBanner = (e) => {
    console.log("change")
    const file = e.target.files[0];
    const url = URL.createObjectURL(file);
    const fd = new FormData();
    fd.set("file", file)
    fd.set("upload_preset", "banner")
    setBannerFile(fd)
    setBannerURL(url);
  }
  
  
  useEffect(() => {
    console.log(user);
    if(!user) return
    getData();
  }, [user])
  
  return (
    <div className="w-full h-dvh grid content-center">
      <h2 className="font-bold text-2xl m-3 fixed top-0 left-0">Setup Your Account</h2>
      <div>
        <form id="handleForm" onSubmit={handleForm} className="flex flex-wrap justify-center">
          <label className="my-6 relative">
             <input onChange={addBanner} type="file" accept="image/*" className="hidden" />
             <img src={bannerURL} className={`w-full aspect-3/1 object-cover ${load ? "bg-gray-200 animate-pulse" : "bg-slate-200"}`} alt="banner" />
             <p className="absolute left-0 top-0 text-xs bg-black text-white py-1 px-2 rounded-br-md">Banner</p>
             <div>
               <svg className="absolute left-1/2 top-1/2 -translate-1/2 bg-slate-700 p-2 rounded-full opacity-95" xmlns="http://www.w3.org/2000/svg" height="42px" viewBox="0 -960 960 960" width="42px" fill="#FFFFFF"><path d="M480-260q75 0 127.5-52.5T660-440q0-75-52.5-127.5T480-620q-75 0-127.5 52.5T300-440q0 75 52.5 127.5T480-260Zm0-80q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM160-120q-33 0-56.5-23.5T80-200v-480q0-33 23.5-56.5T160-760h126l74-80h240l74 80h126q33 0 56.5 23.5T880-680v480q0 33-23.5 56.5T800-120H160Zm0-80h640v-480H638l-73-80H395l-73 80H160v480Zm320-240Z"/></svg>
             </div>
          </label>
          <label className="mb-8 mt-6 relative">
             <input onChange={addPfp} type="file" accept="image/*" className="hidden" />
             <img src={pfpURL} className={`w-32 h-32 ml-4 mr-3 rounded-full object-cover shadow-[0_0_4px_rgba(0,0,0,0.25)] ${load ? "animate-pulse" : ""}`} alt="pfp" />
             <div>
               <svg className="absolute left-36 top-32 -translate-full bg-slate-700 p-2 rounded-full opacity-95" xmlns="http://www.w3.org/2000/svg" height="42px" viewBox="0 -960 960 960" width="42px" fill="#FFFFFF"><path d="M480-260q75 0 127.5-52.5T660-440q0-75-52.5-127.5T480-620q-75 0-127.5 52.5T300-440q0 75 52.5 127.5T480-260Zm0-80q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM160-120q-33 0-56.5-23.5T80-200v-480q0-33 23.5-56.5T160-760h126l74-80h240l74 80h126q33 0 56.5 23.5T880-680v480q0 33-23.5 56.5T800-120H160Zm0-80h640v-480H638l-73-80H395l-73 80H160v480Zm320-240Z"/></svg>
             </div>
          </label>
          <label htmlFor="username" className="w-4/5 text-left text-sm">Username</label>
          <input id="username" name="username" value={formData.username} onChange={handleChange} type="text" placeholder="Your name" required
           className="w-4/5 bg-slate-100 p-2 m-1 rounded-lg"
          />
          <label htmlFor="handle" className="w-4/5 text-left text-sm">Handle</label>
          <div className="flex items-center w-4/5">
            <p className="bg-black text-white p-2 rounded-l-lg font-bold">@</p>
            <input id="handle" name="handle" value={formData.handle} onChange={handleChange} type="text" placeholder="handle name" required 
             className="w-4/5 bg-slate-100 p-2 my-1 flex-1  rounded-r-lg"
            />
          </div>
          <label htmlFor="about" className="w-4/5 text-left text-sm">About</label>
          <input id="about" name="about" value={formData.about} onChange={handleChange} type="text" placeholder="About Yourself" required 
           className="w-4/5 bg-slate-100 p-2 m-1 rounded-lg"
          />
          <button type="submit" 
            className="w-4/5 bg-black text-white p-2 m-1 rounded-lg"
          >Submit</button>
        </form>
      </div>
    </div>
  )
}

export default Setup;