import React, { useEffect, useState } from 'react'
import headerlogo from '../images/headerlogo.png'
import './Home.css'
import { FaSearch } from "react-icons/fa";
import { HiOutlineShoppingCart } from "react-icons/hi2";
import { FaUser } from "react-icons/fa";
import slideimage from '../images/slideimage.png'
import grocery from '../shopbycategory/grocery.png'
import { FaTimes } from "react-icons/fa";
import { FaXmark } from 'react-icons/fa6';
import { RiDeleteBinLine } from "react-icons/ri";
import { FaIndianRupeeSign } from "react-icons/fa6";
import Header from './Header';
import { GoogleLogin } from "@react-oauth/google";
import beverages from '../shopbycategory/beverages.png';
import snaksandbiscuits from '../shopbycategory/snaksandbiscuits.png'
import dairyandeggs from '../shopbycategory/dairyandeggs.png';
import household from '../shopbycategory/household.png';
import personalcare from '../shopbycategory/personalcare.png';
import sweetsandchocolates from '../shopbycategory/sweetsandchocolates.png'
import { useNavigate } from 'react-router-dom';
export const Home = ({cart}) => {
  const[productsdata,setproductsdata]=useState([])
  const[active,setactive]=useState(false)
  const navigate=useNavigate()
  const lognavigate=useNavigate()
  const handlecategory=()=>{
    navigate('/categories')
  //   fetch("http://127.0.0.1:8000/api/productsall/").then((response)=>response.json()).then((data)=>console.log(data))
  // }
  }
  useEffect(() => {

        const token = localStorage.getItem("access");

        if (!token) {
            navigate("/", { replace: true });
        }

  }, [lognavigate]);
  return (
    <div>
        <Header cart={cart}/>
        <div className='home-section'>
          <div className='slide-image'>
            <img src={slideimage} className='slimage'/>
          </div>
          <h1 className='sbc-heading'>Shop by category</h1>
          <div className='shop-by-category'>
            <div className='sbc-box' onClick={handlecategory}>
                <div className='sbc-box-image'>

              <img src={grocery} className='box-image'/>
                </div>
              <p className='box-heading'>grocery & Staples</p>
            </div>
            <div className='sbc-box' onClick={handlecategory}>
                <div className='sbc-box-image'>

              <img src={beverages} className='box-image'/>
                </div>
              <p className='box-heading'>Cool Drinks</p>
            </div>
            <div className='sbc-box' onClick={handlecategory}>
                <div className='sbc-box-image'>

              <img src={snaksandbiscuits} className='box-image'/>
                </div>
              <p className='box-heading'>Snakes & Biscuits</p>
            </div>
            <div className='sbc-box' onClick={handlecategory}>
                <div className='sbc-box-image'>

                   <img src={personalcare} className='box-image'/>
                </div>
              <p className='box-heading'>Personal Care</p>
            </div>
            <div className='sbc-box' onClick={handlecategory}>
              <div className='sbc-box-image'>
                 <img src={household} className='box-image'/>
              </div>
              <p className='box-heading'>household</p>
            </div>
            <div className='sbc-box' onClick={handlecategory}>
              <div className='sbc-box-image'>
                 <img src={dairyandeggs} className='box-image'/>
              </div>
              <p className='box-heading'>Dairy & Eggs</p>
            </div>
            <div className='sbc-box' onClick={handlecategory}>
              <div className='sbc-box-image'>
                 <img src={sweetsandchocolates} className='box-image'/>
              </div>
              <p className='box-heading'>Sweets & Chocolates</p>
            </div>
            {/* <div className='sbc-box'>
              <div className='sbc-box-image'>
                  <img src={dairyandeggs} className='box-image'/>
              </div>
              <p className='box-heading'>Dairy & Eggs</p>
            </div> */}
            
            {/* <div className='sbc-box'>
              <img src={personalcare} className='box-image'/>
              <p className='box-heading'>Personal Care</p>
            </div> */}
          </div>
        </div>
    </div>
  )
}
export default Home;
