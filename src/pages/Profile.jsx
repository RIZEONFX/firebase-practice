import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import defaultBanner from '../assets/default-banner.png';
import defaultPfp from '../assets/default-pfp.jpg';
import { db } from '../firebase'; 
import { doc, getDoc } from 'firebase/firestore'; 
import useAuthUser from '../hooks/useAuthUser';

function Profile(){
  let currentUser = useAuthUser();
  let { uid } = useParams();
  const navigate = useNavigate();
  
  // const [uid, setUid] = useState("");
//  const [userData, setUserData] = useState(null);
  const [isOwner, setIsOwner] = useState(true)
  
  const { data: userData, isLoading, error } = useQuery({
    queryKey: ["user", uid],
    queryFn: getData,
    enabled: !!uid
  })
 
  useEffect(() =>  {
    if(!currentUser) return
    currentUser.uid == uid ? setIsOwner(true) : setIsOwner(false);
  }, [currentUser, userData])
  
  /*useEffect(() => {
    if(!uid) return;
    getData();
  }, [uid])*/
  
  async function getData(){
    try {
      const docRef = doc(db, "users", uid);
      const docSnap = await getDoc(docRef);
      if(docSnap.exists()){
        return docSnap.data()
      } 
    } catch(err){
        window.alert("error getting user data")
        console.log(err)
    }
  }
  
  if(userData){
    return (
      <div>
        <div className="shadow-[0_0_3px_rgba(0,0,0,0.3)] pb-1.5">
          <div>
            <img src={userData.banner ? userData.banner : defaultBanner} className="w-full aspect-3/1 bg-slate-200" />
          </div>
          <div className="h-18 flex">
            <img src={userData.pfp ? userData.pfp : defaultPfp} className="w-24 h-24 ml-4 mr-3 rounded-full shadow-[0_0_4px_rgba(0,0,0,0.25)] relative bottom-8" />
            <div className="p-1 flex grow-1 justify-between">
              <div className="text-left">
                <p className="text-md">{userData.username}</p>
                <p className="text-sm font-semibold">{userData.handle}</p>
              </div>
                <div className="m-2">
                  { isOwner ?
                    <button onClick={() => navigate('/setup')} className="px-4 py-1 bg-black rounded-lg">
                      <span className="text-white font-bold text-sm">Edit</span>
                    </button>
                    :
                    <button className="px-4 py-1 bg-black rounded-lg">
                      <span className="text-white font-bold text-sm">Chat</span>
                    </button>
                  }
                </div>
            </div>
          </div>
          <div className="p-1.5 flex justify-between items-center gap-1">
            <div className="text-left">
              <p className="font-semibold">About</p>
              <p className="text-sm italic overflow-auto max-w-42">{userData.about}</p>
            </div>
            <div className="flex gap-2 px-1.5 py-1 border rounded h-12 text-sm">
              <div>
                <p className="font-semibold text-left">Following</p>
                <p className="text-sm">42</p>
              </div>
              <div>
                <p className="font-semibold text-left">Follower</p>
                <p>765</p>
              </div>
              <div>
                <p className="font-semibold text-left">Like</p>
                <p>56</p>
              </div>
            </div>
          </div>
          <div className="flex">
            <p className="text-left py-1 px-1.5 font-semibold text-sm">UID: {uid}</p>
          </div>
          { currentUser && !isOwner &&
          <div className="p-1">
            <button className="w-full rounded-xl py-1 bg-black text-white font-bold text-md">FOLLOW</button>
          </div>
          }
        </div>
      </div>
    )
  } else {
    return (
      <div>
        <div className="shadow-[0_0_3px_rgba(0,0,0,0.3)] pb-1.5">
          <div>
            <img src={defaultBanner} className="w-full aspect-3/1 bg-slate-200" />
          </div>
          <div className="h-18 flex">
            <img src={defaultPfp} className="w-24 h-24 ml-4 mr-3 rounded-full shadow-[0_0_4px_rgba(0,0,0,0.25)] relative bottom-8" />
            <div className="p-1 flex grow-1 justify-between">
              <div className="text-left">
                <p className="text-md">load...</p>
                <p className="text-sm font-semibold">load...</p>
              </div>
                <div class="m-2">
                  <button className="px-4 py-1 bg-black rounded-lg">
                    <span className="text-white font-bold text-sm">Load</span>
                  </button>
                </div>
            </div>
          </div>
          <div className="p-1.5 flex justify-between items-center gap-1">
            <div className="text-left">
              <p className="font-semibold">About</p>
              <p className="text-sm italic overflow-auto max-w-42">Load..</p>
            </div>
            <div className="flex gap-2 px-1.5 py-1 border rounded h-12 text-sm">
              <div>
                <p className="font-semibold text-left">Following</p>
                <p className="text-sm"></p>
              </div>
              <div>
                <p className="font-semibold text-left">Follower</p>
                <p></p>
              </div>
              <div>
                <p className="font-semibold text-left">Like</p>
                <p></p>
              </div>
            </div>
          </div>
          <div className="flex">
            <p className="text-left py-1 px-1.5 font-semibold text-sm">UID: </p>
          </div>
        </div>
      </div>
    )
  }
}

export default Profile;