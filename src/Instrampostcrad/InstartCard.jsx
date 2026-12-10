import React,{useState} from 'react'
import './instartcard.css'
export default function InstartCard() {
      let [like,setLike]=useState(false)
      let [follo,setunfollow]=useState('Follow')
      let [save,setsave]=useState(false)
      const hunfollow=()=>{
        if(follo==="Follow"){
        setunfollow("UnFollow")
        
        }
        else{
          setunfollow("Follow")
        }
      }
      const unlike=()=>{
        setLike(!like)
      }
      const unsave=()=>{
        setsave(!save)
      }

      return (
         
            <div>
                <div className="instagram-post-card">

                    <div className="post-header">

                        <div className="profile-details">
                            <img
                                src="./Assets/profile.jpeg"
                                alt="Profile"
                            />

                            <h1>RaviRaju</h1>
                        </div>

                        <div className="post-actions">
                            <p onClick={hunfollow}>{follo}</p>
                            <p>...</p>
                        </div>

                    </div>

                    <img
                        className="post-image"
                        src="./Assets/images1.jpeg"
                        alt="Watch post"
                    />

                    <div className="post-footer">
                        <p onClick={unlike} style={{ cursor: 'pointer' }}>
                            <svg width="24" height="24" viewBox="0 0 24 24"
                                fill={like ? "#ed4956" : "none"}
                                stroke={like ? "#ed4956" : "black"}
                                strokeWidth="2" strokeLinejoin="round">
                                <path d="M12 21s-7.5-4.6-9.5-9.2C1.2 8.6 3.3 4.5 7.2 4.5c2.1 0 3.6 1.1 4.8 2.8 1.2-1.7 2.7-2.8 4.8-2.8 3.9 0 6 4.1 4.7 7.3C19.5 16.4 12 21 12 21z" />
                            </svg>
                        </p>
                        <p>💬</p>
                        <p onClick={unsave}>
                            <svg width="24" height="24" viewBox="0 0 24 24"
                                fill={save ? "black":"none"}
                                stroke={save ? "balck":"black"}
                                strokeWidth="2"
                                strokeLinejoin="round">
                                <path d="M6 3h12v18l-6-5-6 5z" />
                            </svg>
                        </p>
                    </div>

                </div>
            </div>

    )
  
  
}
