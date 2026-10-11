import React from 'react'
import './Checkout.css'
import Header from './Header'
import Checkout from './Checkout'
import CheckoutList from './CheckoutList'
import { useEffect,useState } from 'react'
import { MdVerifiedUser } from "react-icons/md";
import { BsShieldCheck } from "react-icons/bs";
import { FaTruckFast } from "react-icons/fa6";
import PhonePeQR from './PhonePeQR'
import cod from '../images/cod.png'
import upi from '../images/upi.png'
import bigtickmark from '../images/bigtickmark.png'
import { replace, useNavigate } from 'react-router-dom'
export const Order = ({cart,setcart}) => {
  const navigate=useNavigate()
  const [css,setcss]=useState(false)
  var amount=0
  {cart.map((e)=>{amount+=e.price*e.count})}
  const [selected,setselected]=useState("")
  useEffect(()=>{
    setcss(true)
  })
  const handledone=()=>{
    setcart([])
    navigate("/home",{replace:true})
  }
  return (
    <div >
        <Header cart={cart}/>
        <div className='checkout-direction-path'>
              <div className='direction-boxone'>
                1
              </div>
              <p className='direction-name-one'>Address</p>
              <div className='direction-line'>

              </div>
              <div className={css?"direction-boxtwo-active":"direction-boxtwo"}>
                2
              </div>
              <p className={css?"direction-name-two-active":"direction-name-two"}>Payment</p>
              <div className='direction-line'>

              </div>
              <div className={css?"direction-boxthree-active":"direction-boxthree"}>
                3
              </div>
              <p className={css?"direction-name-three-active":"direction-name-three"}>Place Order</p>
             
        </div>
       <div className='payment-entire-section'>
        <div className='payment-section'>
            <img src={bigtickmark} className='success-icon'/>
            <h1 className='order-heading'>Order Placed Successfully</h1>
            {/* <h1 className='order-id'>Order Id : 2949949494</h1> */}
            <button className='order-done' onClick={handledone}>Done</button>
        </div>
        <div className='right-entire-section'>
              <CheckoutList cart={cart}/>
        </div>
        </div> 
    </div>
  )
}
export default Order
