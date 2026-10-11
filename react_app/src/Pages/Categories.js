import React, { useEffect, useState } from 'react'
import Header from './Header'
import './Categories.css'
import { GiWheat } from "react-icons/gi";
import { LuCupSoda } from "react-icons/lu";
import { FaCookieBite } from "react-icons/fa";
import { FaPumpSoap } from "react-icons/fa";
import { MdCleaningServices } from "react-icons/md";
import { TbMilk } from "react-icons/tb";
import { BsGrid3X3GapFill } from "react-icons/bs";
import { FaSearch } from "react-icons/fa";
import { GiChocolateBar } from "react-icons/gi";
import thumsup from '../images/thumsup.png'
import { FaIndianRupeeSign } from "react-icons/fa6";
export const Categories = ({cart,setcart,setTamount}) => {
  const [css,setcss]=useState("")
  const [producttype,setproducttype]=useState("")
  const [productsdata,setproductsdata]=useState([])
  const [addbtn,setaddbtn]=useState(null)
  useEffect(()=>{
    fetch(`http://127.0.0.1:8000/api/productsall`)

    .then((response)=>response.json()).then((data)=>{
       setproductsdata(data)
    })
    .catch((error)=>{alert(error)})
  },[])
  // useEffect(()=>{
  //   const savedCart = JSON.parse(localStorage.getItem(cart));

  // if (savedCart) {
  //   setcart(savedCart);
  // }
  // },[])
  const productcategory=(type)=>{
    setcss(type)
    setproducttype(type)
    fetch(`http://127.0.0.1:8000/api/products/?name=${encodeURIComponent(type)}`)

    .then((response)=>response.json()).then((data)=>{
       setproductsdata(data)
    })
    .catch((error)=>{alert(error)})
  }
  // useEffect(()=>{
  //    fetch(`http://127.0.0.1:8000/api/products/all/`)

  //   .then((response)=>response.json()).then((data)=>{
  //      setproductsdata(data)
  //   })
  //   .catch((error)=>{alert(error)})
  // },[])
  return (
    <div>
      <Header cart={cart} setcart={setcart} setTamount={setTamount}/>
      <div className='categories'>
      <div className='categories-side-bar'>
        <h1 className='categories-side-bar-heading'>Categories</h1>
        <div className='categories-side-bar-lis'>
          <div className={css!="Grocery & Staples"?"categories-side-bar-item":"categories-side-bar-item-active"} onClick={()=>productcategory("Grocery & Staples")}><GiWheat className='categories-side-bar-icon'/>Grocery & Staples</div>
          <div className={css!="Cool Drinks"?"categories-side-bar-item":"categories-side-bar-item-active"} onClick={()=>{productcategory("Cool Drinks")}}><LuCupSoda className='categories-side-bar-icon'/>Cool Drinks</div>
          <div className={css!="Snacks & Biscuits"?"categories-side-bar-item":"categories-side-bar-item-active"} onClick={()=>{productcategory("Snacks & Biscuits")}}><FaCookieBite className='categories-side-bar-icon'/>Snakes & Biscuits</div>
          <div className={css!="Personal Care"?"categories-side-bar-item":"categories-side-bar-item-active"} onClick={()=>{productcategory("Personal Care")}}><FaPumpSoap className='categories-side-bar-icon'/>Personal Care</div>
          <div className={css!="HouseHold"?"categories-side-bar-item":"categories-side-bar-item-active"} onClick={()=>{productcategory("HouseHold")}}><MdCleaningServices className='categories-side-bar-icon'/>Household</div>
          <div className={css!="Dairy & Eggs"?"categories-side-bar-item":"categories-side-bar-item-active"} onClick={()=>{productcategory("Dairy & Eggs")}}><TbMilk className='categories-side-bar-icon'/>Dairy & Eggs</div>
          <div className={css!="Sweets & Chocolates"?"categories-side-bar-item":"categories-side-bar-item-active"} onClick={()=>{productcategory("Sweets & Chocolates")}}><GiChocolateBar className='categories-side-bar-icon'/>Sweets & Chocolates</div>
          {/* <div className={setcss?"categories-side-bar-item":"categories-side-bar-item-active"} onClick={()=>{setcss(true)}}><BsGrid3X3GapFill className='categories-side-bar-icon'/>More</div> */}
        </div>
      </div>
      <div className='categories-middle-bar'>
        <div className='Categories-middle-bar-oneline'>
          {console.log(producttype)}
          <div className='categories-middle-bar-headingbox'>

            <h1 className='categories-middle-bar-heading'>{producttype?`${producttype}`:"All Products"}</h1>
          </div>
          {/* <div className='categories-middle-bar-inputbox'>
            <input type='text' className='categories-middle-bar-input' placeholder='Search in Beverages...'/>
            <FaSearch className='categories-middle-box-searchicon'/>
          </div> */}
        </div>
        <div className='categories-middle-bar-list'>
        
         {productsdata.map((e) => {

          const alreadyExists = cart.some(item => item.id === e.id);

          return (
              <div className='categories-middle-bar-item' key={e.id}>

                  <div className='cmbi-imagesection'>
                      <img
                          src={`http://127.0.0.1:8000${e.image}`}
                          className='cmbi-image'
                          alt={e.product_name}
                      />
                  </div>

                  <div className='cmbi-middle-half'>
                      <p className='cmbim-title'>{e.product_name}</p>
                      <p className='cmbim-quan'>{e.quantity}</p>
                  </div>

                  <div className='cmbi-lower-half'>
                      <p className='cmbil-figure'>
                          <FaIndianRupeeSign className='cmbil-rupee-icon'/>
                          {e.price}
                      </p>

                      <button
                          className={alreadyExists ? "cmbil-btn added" : "cmbil-btn"}
                          onClick={() => {
                              if (!alreadyExists) {
                                  setcart([...cart, e]);
                              }
                          }}
                      >
                          {alreadyExists ? "ADDED" : "ADD"}
                      </button>
                  </div>

              </div>
          );
      })}
        </div>
      </div>
      </div>
    </div>
  )
}
export default Categories