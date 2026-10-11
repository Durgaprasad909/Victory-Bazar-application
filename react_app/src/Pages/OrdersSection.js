import React from 'react'
import './Profile.css'
import Header from './Header'
import { Profile } from './Profile'
import { FaUser } from 'react-icons/fa'
import { FaShoppingBag } from "react-icons/fa";
export const OrdersSection = ({cart,name}) => {
  return (
    <div>
      <Header cart={cart}/>
      <div className='profile-entire-section'>
         <Profile btncss="orders" name={name}/>
         <div className='profile-section-middlebar'>
                <h1 className='psm-myprofile'>My Orders</h1>
                <p className='psm-msg'>Track and manage your orders</p>
                <div className='orders-entire-section'>
                    
                    <div className='oes-box-section'>
                        <p className='oes-icon-set'><FaShoppingBag className='oes-icon'/></p>
                        <div className='oes-box-one'>
                            <p className='oes-box-one-orderhead'>Order ID</p>
                            <p className='oes-box-one-orderid'>VB100124</p>
                        </div>
                        <div className='oes-box-two'>
                            <p className='oes-box-two-datehead'>Date</p>
                            <p className='oes-box-two-date'>22 AUG 2025, 10:30 AM</p>
                        </div>
                        <div className='oes-box-three'>
                            <p className='oes-box-three-amounthead'>Amount</p>
                            <p className='oes-box-three-amount'>521.00</p>
                        </div>
                        <div className='oes-box-four'>
                            <p className='oes-box-four-statushead'>Payment</p>
                            <p className='oes-box-four-status'>Done</p>
                        </div>
                        <div className='oes-box-four'>
                            <p className='oes-box-four-statushead'>Status</p>
                            <p className='oes-box-four-status'>Pending</p>
                        </div>
                        <div className='oes-box-five'>
                            <p className='oes-box-five-lasthead'>View items</p>
                            <button className='oes-box-five-last'>View</button>
                        </div>
                    </div>
                </div>
         </div>
      </div>
    </div>
  )
}
