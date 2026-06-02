import { useState, useEffect } from 'react';
import VidUpload from '../components/VidUpload';
import ImgUpload from '../components/ImgUpload';

function Upload(){
  const [optionUpload, setOptionUpload] = useState("");
  const [el, setEl] = useState("");
  
  const changeUpload = (e) => {
    const val = e.target.value;
    setOptionUpload(val)
    window.localStorage.setItem("lastSelected", val)
  }
  
  useEffect(() => {
    setOptionUpload(window.localStorage.getItem("lastSelected"))
  }, [])
  
  useEffect(() => {
    if(!optionUpload){
      setEl(<h3 className="absolute top-1/2 left-1/2 -translate-1/2 font-bold underline w-full">SELECT OPTION FIRST FOR UPLOAD</h3>)
    }
  }, [optionUpload])
  
  return (
    <div>
      <div className="bg-slate-900 flex flex-wrap justify-center">
        <form className="flex w-full">
          <label className="p-2 rounded flex-1 cursor-pointer">
            <input type="radio" name="option" value="image" onChange={changeUpload} className="hidden" />
            <p className="font-semibold text-white">Image</p>
          </label>
          <label className="p-2 rounded flex-1 cursor-pointer">
            <input type="radio" name="option" value="video" onChange={changeUpload} className="hidden" />
            <p className="font-semibold text-white">Video</p>
          </label>
        </form>
        <div className={`w-1/2 h-1 bg-sky-600 transition duration-300 ease-in-out ${optionUpload == "image" ? "-translate-x-1/2" : optionUpload == "video" ? "translate-x-1/2" : ""} ${optionUpload ? "visible opacity-100" : "invisible opacity-0"}`}></div>
      </div>
      { !optionUpload ? el : optionUpload == "image" ? <ImgUpload /> : <VidUpload /> }
    </div>
  )
}

export default Upload