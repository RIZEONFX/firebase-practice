import { useState, useEffect } from 'react';
import useUploadStore from '../store/useUploadStore';
import useAuthUser from '../hooks/useAuthUser';
import { doc, setDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";

function ImgUpload(){
  const file = useUploadStore(state => state.file)
  const [preview, setPreview] = useState(null);
  const user = useAuthUser();
  const [formData, setFormData] = useState({
    sender: "",
    url: "",
    title: "",
    hashtag: "",
    createdAt: serverTimestamp(),
    desc: "",
    comments: []
  })
  
  useEffect(() => {
    if(!file) return
    const url = URL.createObjectURL(file)
    setPreview(url)
    return () => URL.revokeObjectURL(url)
  }, [file])
  
  
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }
  
  const handleUpload = async (e) => {
    e.preventDefault();
    if(!user) return
    const finalData = { ...formData }
    finalData.sender = user.uid;
    console.log(finalData)
    try {
      const newPostRef = doc(collection(db, "image"))
      await setDoc(newPostRef, finalData)
      window.alert("successfull add new post")
    } catch(err) {
      console.log(err)
    }
  }
 
  return (
    <form onSubmit={handleUpload} className="p-2">
      <div className="flex gap-2">
        <div className="relative w-1/4 aspect-3/4 bg-black rounded overflow-auto flex justify-center items-center">
          { file && preview ?
          <img src={preview} className="object-cover" />
          :
          <div className="">
            <svg className="p-2 rounded-full opacity-95" xmlns="http://www.w3.org/2000/svg" height="42px" viewBox="0 -960 960 960" width="42px" fill="#FFFFFF"><path d="M480-260q75 0 127.5-52.5T660-440q0-75-52.5-127.5T480-620q-75 0-127.5 52.5T300-440q0 75 52.5 127.5T480-260Zm0-80q-42 0-71-29t-29-71q0-42 29-71t71-29q42 0 71 29t29 71q0 42-29 71t-71 29ZM160-120q-33 0-56.5-23.5T80-200v-480q0-33 23.5-56.5T160-760h126l74-80h240l74 80h126q33 0 56.5 23.5T880-680v480q0 33-23.5 56.5T800-120H160Zm0-80h640v-480H638l-73-80H395l-73 80H160v480Zm320-240Z"/></svg>
          </div>
          }
        </div>
        <textarea type="text" name="title" onChange={handleChange} placeholder="Title" className="flex-1 bg-slate-200 rounded p-1"></textarea>
      </div>
      <input type="text" name="hashtag" onChange={handleChange} placeholder="Hastag (#example1 #example2)" className="bg-slate-200 rounded p-1 w-full my-2" />
      <textarea type="text" name="desc" onChange={handleChange} placeholder="Description" className="bg-slate-200 rounded p-1 w-full h-62"></textarea>
      <button type="submit" className="bg-black text-white w-full p-2 rounded ">UPLOAD</button>
    </form>
  )
}

export default ImgUpload;