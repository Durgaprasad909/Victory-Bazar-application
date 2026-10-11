import React, { use, useEffect, useState } from 'react'
import './Register.css'
import loginslideimage from '../images/loginslideimage.png'
import { FcGoogle } from "react-icons/fc";
import { MdEmail } from "react-icons/md";
import { FaLock } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from "react-icons/fa";

export const Register = () => {
  const navigate=useNavigate()
  const homenavigate=useNavigate()
  const [name,setname]=useState("")
  const [email,setemail]=useState("")
  const [password,setpassword]=useState("")
  const [phone_num,setphone_num]=useState()
  const handlelogin=()=>{
    navigate("/")
  }
  useEffect(()=>{
    const token=localStorage.getItem("access")
    if (token){
       homenavigate("/home")
    }
  },[homenavigate])
  const handlesignup=()=>{
        fetch("http://127.0.0.1:8000/api/register/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: name,
        email: email,
        password:password,
        phone_num:phone_num
      }),
    })
      .then((response) => response.json()).then((data) => {
        console.log(data);
    
        if (data.message === "success") {
            navigate("/home");
        } else {
            alert("Email is already existed");
        }
    }).catch((error) => {
        console.log(error);
    });
  }
  return (
    <div>
        <div className='entire-section'>
        <div className='image-section'>
           <img src={loginslideimage}/>
        </div>
        <div className='input-section'>
          <p className='new-here'>Already have an account?<span className='Login' onClick={handlelogin}>Login</span></p>
          <h1 className='welcome'>Create account</h1>
          <p className='subwelcome'>sign up to get started</p>
          {/* <label className='email'>Email Address</label>
          <input type='email'className='email-input' placeholder='Enter Your Email' /><br></br>
          <label className='password'>Password</label>
          <input type='password' className='password-input' placeholder='Enter Your Password'/>
          <p className='forgot'>Forgot Password</p> */}
          
          {/* <button className='btn'>Login</button>
          <span className='login-with'>Or login with</span>
          <div className='google'><span className='google-icon'><FcGoogle/></span><p className='continue-with'>Continue with Google</p></div> */}
          <div className='input-section-forms'>
            <p className='input-name'>Name</p>
            <input type='name' className='input' value={name} onChange={(e)=>{setname(e.target.value)}}/>
            <p  className='input-name' >Email Address</p>
            <input type='email' className='input' value={email} onChange={(e)=>{setemail(e.target.value)}}/>
            <p  className='input-name'>Password</p>
            <input type='password' className='input'/>
            <p  className='input-name'>Confirm Password</p>
            <input type='password' className='input' value={password} onChange={(e)=>{setpassword(e.target.value)}}/>
            <p  className='input-name'>Mobile Number(optional)</p>
            <input type='number' className='input' value={phone_num} onChange={(e)=>{setphone_num(e.target.value)}}/>
            <button className='btn' onClick={handlesignup}>Sign Up</button>
          <span className='login-with'>Or login with</span>
          <div className='google'><span className='google-icon'><FcGoogle/></span><p className='continue-with'>Continue with Google</p></div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Register