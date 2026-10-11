import React, { useEffect, useState } from 'react'
import Header from './Header'
import './Checkout.css'
import { data, useNavigate } from 'react-router-dom';
import { Address } from './Address';
import CheckoutList from './CheckoutList';
import { IoLocationSharp } from "react-icons/io5";
import amalapuramLocations from '../amalapuramVillages'
import amalapuramStreets from '../amalapuramStreets'
import amalapuramData from '../amalapuramData';
export const Checkout = ({cart,setcart,user_id}) => {
  const [village,setvillage]=useState("")
  const [street,setstreet]=useState("")
  const [houseno,sethouseno]=useState("")
  const [landmark,setlandmark]=useState("")
  const [phonenum,setphonenum]=useState("")
  const [addressdata,setaddressdata]=useState([])
  const navigate=useNavigate()
  const handlepayment=()=>{
         navigate("/checkout/payment")
    }
  useEffect(()=>{
    
    fetch(`http://127.0.0.1:8000/api/address/?id=${user_id}`).then((response)=>response.json()).then((data)=>
      {
        setaddressdata(data)
     if (data.length>0){
           setstreet(data[0].street)
           setvillage(data[0].village)
           sethouseno(data[0].door_no)
           setlandmark(data[0].landmark)
           setphonenum(data[0].phone_num)
     } 
    }
  ) 
  },[])
  console.log(addressdata)
  return (
      <div>
        <Header cart={cart} setcart={setcart}/>
        <div className='checkout-entire-section'>
          <div className='left-entire-section'>
            <div className='checkout-direction-path'>
              <div className='direction-boxone'>
                1
              </div>
              <p className='direction-name-one'>Address</p>
              <div className='direction-line'>

              </div>
              <div className="direction-boxtwo">
                2
              </div>
              <p className='direction-name-two'>Payment</p>
              <div className='direction-line'>

              </div>
              <div className='direction-boxthree'>
                3
              </div>
              <p className='direction-name-three'>Place Order</p>
             
            </div>   
            {/* <h1 className='checkout-heading'>Checkout</h1> */}
          <div className='checkout-address-section'>
            <h1 className='checkout-address-heading'><IoLocationSharp className='checkout-address-heading-icon'/>Delivery Address</h1>
            <p className='checkout-address-village'>Select village<span className='address-star'>*</span></p>
            {/* <select className='checkout-address-village-input' value={village} onChange={(e)=>{setvillage(e.target.value)}}>
                {amalapuramLocations.map((location) => (
                <option value={location}>
                    {location}
                </option>
                ))}
            </select> */}
            <select
                className="checkout-address-village-input"
                value={village}
                onChange={(e) => {
                    setvillage(e.target.value);
                    setstreet(""); // Reset street when village changes
                }}
            >
                <option value="">Select Village</option>

                {Object.keys(amalapuramData).map((villageName) => (
                    <option key={villageName} value={villageName}>
                        {villageName}
                    </option>
                ))}
            </select>
            <p className='checkout-address-street'>Select Street / Colony<span className='address-star'>*</span></p>
            {/* <select className='checkout-address-street-input' value={street} onChange={(e)=>{setstreet(e.target.value)}}>
                {amalapuramStreets.map((location) => (
                <option value={location} key={location}>
                    {location}
                </option>
                ))}
            </select> */}
            <select
                className="checkout-address-street-input"
                value={street}
                onChange={(e) => setstreet(e.target.value)}
            >
                <option value="">Select Street</option>

                {village &&
                    amalapuramData[village].map((streetName) => (
                        <option key={streetName} value={streetName}>
                            {streetName}
                        </option>
                    ))}
            </select>
            <p className='checkout-address-houseno'>House / Door No.<span className='address-star'>*</span></p>
            <input type='text' className='checkout-address-houseno-input' placeholder="" value={houseno} onChange={(e)=>{sethouseno(e.target.value)}}/>
            <p className='checkout-address-landmark'>Landmark(optional)</p>
            <input type='text' className='checkout-address-landmark-input' placeholder="" value={landmark} onChange={(e)=>{setlandmark(e.target.value)}}/>
            <p className='checkout-address-phonenum'>Phone Number<span className='address-star'>*</span></p>
            <input type='text' className='checkout-address-phonenum-input' placeholder="" maxLength={10} value={phonenum} onChange={(e)=>{setphonenum(e.target.value)}} required/>
            <div className='checkout-address-request'>

            </div>
            <button className='checkout-address-btn' onClick={handlepayment}>Save & Continue</button>
        </div>
          </div>
      <div className='right-entire-section'>
        <CheckoutList cart={cart}/>
      </div>
      </div>
    </div>
  )
}
export default Checkout