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
import { useNavigate } from 'react-router-dom'
export const Payment = ({cart,setcart,address}) => {
  const navigate=useNavigate()
  const [css,setcss]=useState(false)
  const [nextcss,setnextcss]=useState(false)
  const [disabled,setdisabled]=useState(false)
  const [Transactionid,setTransactionid]=useState("")
  var amount=0
  {cart.map((e)=>{amount+=e.price*e.count})}
  const [selected,setselected]=useState("")
  useEffect(()=>{
    setcss(true)
  })
 
  const handlenext=()=>{
    console.log(Transactionid)
    if (Transactionid!="")
    {
      navigate("/order",{replace:true})
    }
    else{
      alert("Please Enter Transaction Id")
    }
  }
  return (
    <div >
      {console.log(address)}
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
              <div className='direction-boxthree'>
                3
              </div>
              <p className='direction-name-three'>Place Order</p>
             
        </div>
       <div className='payment-entire-section'>
        <div className='payment-section'>
          <h1 className='payment-choose-heading'>Choose Payment Method</h1>
          <div className={selected!="csd"?"payment-cash-on-delivery":"payment-cash-on-delivery active"} onClick={()=>{
            setselected("csd")
            setnextcss(true)
            setTransactionid("csd")
          }
          }>
            <input type='checkbox' className='payment-checkbox' checked={selected=="csd"?true:false}/>
            <img src={cod} className='payment-cod-image'/>
            <div className='payment-inner-text'>
              <p className='pit-cod'>Cash On delivery</p>
              <p className='pit-msg'>Pay in cash when your order is delivered</p>
            </div>
          </div>
          <div className={selected!="upi"?"payment-phonepay":"payment-phonepay active"}>
            <div className='payment-one-line' onClick={()=>{setselected("upi")
              setnextcss(true)
              
            }}>
              <input type='checkbox' className='payment-checkbox' checked={selected=="upi"?true:false}/>
              <img src={upi} className='payment-cod-image'/>
              <div className='payment-inner-text'>
                <p className='pit-cod'>UPI</p>
                <p className='pit-msg'>Pay securly using any UPI app</p>
              </div>
            </div>
            <div className={selected=="upi"?'payment-full-lader':'payment-full-lader-active'}>
              <div className='pfl-entire-section'>
                <div className='pfl-image'>
                  <PhonePeQR cart={cart}/>
                </div>
                <div className='pfl-content'>
                  <p className='pfl-content-scan'>Scan and pay with any Upi App</p>
                  <p className='pfl-content-amount'>Amount Payable : {amount>=500?amount:amount+50}</p>
                  <p className='pfl-content-inputhead'>Transaction ID<span className='address-star'>*</span></p>
                  <input type='text' className='pfl-content-input' maxLength={12} value={Transactionid} onChange={(e)=>{setTransactionid(e.target.value)}}/>
                </div>
              </div>
            </div>
          </div>
          <button className={nextcss?'payment-next-btn':'payment-next-btn blur'} onClick={handlenext} disabled={disabled}>Next</button>
          <div className='payment-labels'>
            <MdVerifiedUser className='pls-icon'/><p className='payment-labels-secure'>100% Secure Payments</p>
            <BsShieldCheck className='plt-icon'/><p className='payment-labels-trust'>Trusted & Safe</p>
            <FaTruckFast className='plr-icon'/><p className='payment-labels-returns'>Easy Returns</p>
          </div>
        </div>
        <div className='right-entire-section'>
              <CheckoutList cart={cart}/>
        </div>
        </div> 
    </div>
  )
}
