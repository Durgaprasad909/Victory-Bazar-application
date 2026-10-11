import React from 'react'
import './CheckoutList.css'
import { useState } from 'react';
import { FaTimes } from "react-icons/fa";
import { FaXmark } from 'react-icons/fa6';
import { RiDeleteBinLine } from "react-icons/ri";
import { FaIndianRupeeSign } from "react-icons/fa6";
import thumsup from '../images/thumsup.png'
export const CheckoutList = ({cart}) => {
    const[active,setactive]=useState(false)
    var Totalprice=0
    var subtotal=0
    var delivery_charge=50
  return (
    <div className='checkoutlist-section'>
        <div className='checkoutlist-section-items'>
          {cart.map((e)=>(
            <div className='checkoutlist-section-oneitem'>
              <div className='checkoutlist-section-oneitem-image'>
                  <img src={`http://127.0.0.1:8000${e.image}`} className='checkoutlist-section-oneitem-img'/>
              </div>
              <div className='checkoutlist-section-oneitem-anotherhalf'>
                <h1 className='checkoutlist-section-product-name'>{e.product_name}</h1>
                <h1 className='checkoutlist-section-calprice'>{`${e.count} * ${e.price} = ${e.count*e.price}`}</h1>
               
              </div>
           </div>
          ))
          }
          
        </div>
        <div className='checkoutlist-section-price'>
          <div className='checkoutlist-section-price-box'>
            <p className='checkoutlist-section-price-box-heading'>{cart.map((e)=>{Totalprice+=e.price*e.count})}{`Total = ${Totalprice>=500?Totalprice:Totalprice+delivery_charge}`}</p>
          </div>
        </div>
    </div>
  )
}
export default CheckoutList