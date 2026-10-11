import React, { useEffect, useState } from 'react'
import './Profile.css'
import { Profile } from './Profile'
import Header from './Header'
import { FaUser } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import { FaBirthdayCake } from "react-icons/fa";
import { FaVenusMars } from "react-icons/fa";
import { FaMapMarkerAlt } from "react-icons/fa";
import { jwtDecode } from 'jwt-decode';
export const ProfileSection = ({cart,name,setname}) => {
  const [label,setlabel]=useState(true)
  const[dob,setdob]=useState()
//   const[name,setname]=useState("")
  const[gender,setgender]=useState("")
  const [profiledata,setprofiledata]=useState([])
  const [email,setemail]=useState("")
  useEffect(()=>{
    const token = localStorage.getItem("access");
    let userId = null;
    if (token) {
        const decoded = jwtDecode(token);
        userId = decoded.user_id;
    }
    fetch(`http://127.0.0.1:8000/api/profiledata/?id=${userId}`).then((response)=>response.json()).then((data)=>
        {
            setprofiledata(data)
            setname(data[0].name)
            setdob(data[0].dateofbirth)
            setemail(data[0].email)
        }
    ) 
  },[])
  const handleupdate=()=>{
    setlabel(!label)
    fetch(`http://127.0.0.1:8000/api/updateprofile/?email=${email}`,{
        method:"POST",
        headers:{
            "content-type":"application/json"
        },
        body:JSON.stringify({
            name,
            gender,
            dob
        })
    })
  }
  console.log(profiledata)
  return (
    <div>
        <Header cart={cart}/>
        {/* <div className='profile-entire-section'>

        <Profile/>
        </div> */}
        <div className='profile-entire-section'>
               <Profile btncss="profile" name={name}/>
            <div className='profile-section-middlebar'>
                    <h1 className='psm-myprofile'>My Profile</h1>
                    <p className='psm-msg'>Manage your account information</p>
                    <div className='psm-one-box'>
                        <FaUser className='psmob-icon'/>
                        <div className='psmob-namehead-box'>

                            <p className='psmob-namehead'>Full Name</p>
                        </div>
                        <div className='psmob-fullname-box'>
                            <p className='psmob-fullname'>{profiledata[0]?.name||"Undefined"}</p>
                        </div>
                    </div>
                    <div className='psm-one-box'>
                        <FaEnvelope className='psmob-icon'/>
                        <div className='psmob-namehead-box'>
                            
                            <p className='psmob-namehead'>Email Address</p>
                        </div>
                        <div className='psmob-fullname-box'>
                            <p className='psmob-fullname'>{profiledata[0]?.email||"Undefined"}</p>
                        </div>
                    </div>
                    <div className='psm-one-box'>
                        <FaPhoneAlt className='psmob-icon'/>
                        <div className='psmob-namehead-box'>
                            
                            <p className='psmob-namehead'>Phone Number</p>
                        </div>
                        <div className='psmob-fullname-box'>
                            <p className='psmob-fullname'>{profiledata[0]?.phone_num||"Undefined"}</p>
                        </div>
                    </div>
                    <div className='psm-one-box'>
                        <FaBirthdayCake className='psmob-icon'/>
                        <div className='psmob-namehead-box'>
                            
                         <p className='psmob-namehead'>Date of Birth</p>
                        </div>
                        <div className='psmob-fullname-box'>
                            <p className='psmob-fullname'>{profiledata[0]?.dateofbirth||"Undefined"}</p>
                        </div>
                    </div>
                    <div className='psm-one-box'>
                        <FaVenusMars className='psmob-icon'/>
                        <div className='psmob-namehead-box'>
                            
                            <p className='psmob-namehead'>Gender</p>
                        </div>
                        <div className='psmob-fullname-box'>
                                <p className='psmob-fullname'>{profiledata[0]?.gender||"Undefined"}</p>
                        </div>
                    </div>
                    <div className='psm-one-box last'>
                        <FaMapMarkerAlt className='psmob-icon'/>
                        <div className='psmob-namehead-box'>
                            
                            <p className='psmob-namehead'>Address</p>
                        </div>
                        <div className='psmob-fullname-box'>
                            <p className='psmob-fullname last'>7-109/1, vinayaka temple street, Amalapuram , 533274</p>
                        </div>               
                    </div> 
                    <button className='psm-editbtn' onClick={(e)=>{setlabel(!label)}}>Edit</button>
                <div className={label?"profile-section-update-display":"profile-section-update-label"}>
                   <p className='psul-name'>Name</p>
                   <input type='text' className='psul-nameinput' value={name} onChange={(e)=>{setname(e.target.value)}}/>
                   <p className='psul-dob'>Date Of Birth</p>
                   <input type='date' className='psul-dobinput' value={dob} onChange={(e)=>{setdob(e.target.value)}}/>
                   <p className='psul-gender'>Gender</p>
                   <select className='psul-genderselect' onChange={(e)=>setgender(e.target.value)} value={gender}>
                    <option value="Gender">Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                   </select>
                   <button className='psul-cancel' onClick={(e)=>{setlabel(!label)}}>Cancel</button>
                   <button className='psul-update' onClick={handleupdate}>Update</button>
                </div>
            </div>
        
       </div>
    </div>
  )
}
export default ProfileSection