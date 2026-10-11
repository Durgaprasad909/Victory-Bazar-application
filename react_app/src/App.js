import React, { useState } from 'react'
import Login from './Pages/Login'
import Home from './Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Categories from './Pages/Categories'
import Register from './Pages/Register'
import { Checkout } from './Pages/Checkout'

import { Payment } from './Pages/Payment'
import {Order} from './Pages/Order'
import { Profile } from './Pages/Profile'
import ProfileSection from './Pages/ProfileSection'
import { OrdersSection } from './Pages/OrdersSection'
import { jwtDecode } from 'jwt-decode'
import { Adminpages } from './Admin/Adminpages'
import Adminitems from './Admin/Adminitems'
import Adminheader from './Admin/Adminheader'
import TakenOrders from './Admin/TakenOrders'
export const App = () => {
  const [cart,setcart]=useState([])
  const [address,setaddress]=useState([])
  const [id,setid]=useState("")
  const [name,setname]=useState("none")
  const token = localStorage.getItem("access");
  let userId = null;
  if (token) {
    const decoded = jwtDecode(token);
    userId = decoded.user_id;
  }
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<Login setid={setid}/>}/>
      <Route path="/register" element={<Register/>}/>
      <Route path="/home" element={<Home cart={cart} />}/>
      <Route path='/categories' element={<Categories cart={cart} setcart={setcart} />}/>
      <Route path='/checkout/address' element={<Checkout cart={cart} setcart={setcart} setaddress={setaddress} user_id={userId}/>}/>
      <Route path='/checkout/payment' element={<Payment cart={cart} setcart={setcart} address={address} id={id}/>}/>
      <Route path='/order' element={<Order cart={cart} setcart={setcart}/>}/>
      <Route path='/profile' element={<ProfileSection cart={cart} name={name} setname={setname} user_id={userId}/>}/>
      <Route path='/profile/orders' element={<OrdersSection cart={cart} name={name}/>}/>
      <Route path='/dashboard' element={<TakenOrders />}/>
      
    </Routes>
    </BrowserRouter>
  
  )
}
export default App