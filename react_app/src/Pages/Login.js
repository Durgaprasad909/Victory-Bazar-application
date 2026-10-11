import React, { useState,useEffect } from 'react'
import './Login.css'
import loginslideimage from '../images/loginslideimage.png'
import { FcGoogle } from "react-icons/fc";
import { MdEmail } from "react-icons/md";
import { FaLock, FaSlackHash } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import { FaEye, FaEyeSlash } from "react-icons/fa";
export const Login = ({setid}) => {
  const navigate=useNavigate();
  const homenavigate=useNavigate();
  const [email,setemail]=useState("")
  const [password,setpassword]=useState("")
  const [cssforinput,setcssforinput]=useState("")
  const[hide,sethide]=useState(true)
  const changetosignup=()=>{
    navigate("/register")
  }
  useEffect(() => {

        const token = localStorage.getItem("access");

        if (token) {
            navigate("/home", { replace: true });
        }

  }, [homenavigate]);
  const handlelogin=()=>{
    if (email!="")
    {
      if (password!="")
      {
        console.log(email,password)
        fetch("http://127.0.0.1:8000/api/login/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    }).then((response) => response.json()).then((data) => {
        
        
        if (data.message === "success") {
            localStorage.setItem("access", data.access);
            localStorage.setItem("refresh", data.refresh);
            navigate("/home",{ replace: true });
        } else {
            alert("Invalid Email or Password");
        }
    }).catch((error) => {
        console.log(error);
    });
      }
      
      else{
        setcssforinput("pass")
      }
    }
    else{
      setcssforinput("email")
      
    }
  }
  return (
    <div>
    
      <div className='entire-section'>
        <div className='image-section'>
           <img src={loginslideimage}/>
        </div>
        <div className='input-section-login'>
          <p className='new-here'>New here?<span className='signup' onClick={changetosignup}>Sign Up</span></p>
          <h1 className='welcome'>Welcome Back!</h1>
          <p className='subwelcome'>Login to continue Shopping</p>
          <div className='input-form'> 
            <p className='input-login-name'>Email Address</p>
            <input type='email' className={cssforinput!="email"?"input-box":"input-box active"} placeholder='Enter Your Email' value={email} onChange={(e)=>setemail(e.target.value)} required/>
            <p className='input-login-name'>Password</p>
            <div className='input-box-password'>

              <input type={hide?"password":"text"} className="input-box-pass" placeholder='Enter Your Password' value={password} onChange={(e)=>setpassword(e.target.value)}/>
              <p className='login-eye'>{hide?(<FaEyeSlash onClick={()=>{sethide(!hide)}}/>):(<FaEye onClick={()=>{sethide(!hide)}}/>)}</p>
            </div>
            <p className='forgot-login'>Forgot Password?</p>
            <button className='btn' onClick={handlelogin}>Login</button>
            <span className='login-with'>Or login with</span>
            <div className='google'><span className='google-icon'><FcGoogle/></span><p className='continue-with'>Continue with Google</p></div>
          
          </div>

        </div>
      </div>
    </div>
  )
}
export default Login