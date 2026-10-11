import React, { useEffect } from 'react'
import Header from './Header'
import { useNavigate } from 'react-router-dom'
import './Profile.css'
import unknownuser from '../images/unknownuser.png'
import { FaUser } from 'react-icons/fa'
import { MdOutlineShoppingBag } from 'react-icons/md'
import { RiLogoutBoxLine } from 'react-icons/ri'
import ProfileSection from './ProfileSection'
export const Profile = ({btncss,name}) => {
  const navigate=useNavigate()
  const handleorders=()=>{
    navigate("/profile/orders")
  }
  const handleprofile=()=>{
    navigate("/profile")
  }
  useEffect(()=>{
    const token=localStorage.getItem("refresh")
    if(!token){
      navigate("/")
    }
  })
  const handlelogout=()=>{
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    navigate("/",{replace:true})
  }
  return (
    <div>
            <div className='profile-sidebar'>
                <div className='profile-sidebar-firsthalf'>
                   <img src={unknownuser} className='psf-image'/>
                   <p className='psf-name'>{name}</p>
                   <p className='psf-email'>prasadganisetti18@gmail.com</p>
                </div>
                <div className='profile-sidebar-anotherhalf'>
                  <div className={btncss=="profile"?'psah-profile show':"psah-profile"} onClick={handleprofile} >
                      <FaUser className='psahp-icon'/>
                      <p className='psahp-heading'>My Profile</p>
                  </div>
                  <div className={btncss=="orders"?'psah-orders show':"psah-orders"} onClick={handleorders} >
                      <MdOutlineShoppingBag className='psaho-icon'/>
                      <p className='psaho-heading'>Your Orders</p>
                  </div>
                  <div className='psah-logout' onClick={handlelogout} >
                      <RiLogoutBoxLine className='psahl-icon'/>
                      <p className='psahl-heading'>Logout</p>
                  </div>
                </div>
            </div>
    </div>
  )
}
