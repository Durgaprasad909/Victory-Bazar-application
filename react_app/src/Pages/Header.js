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
import { useNavigate } from 'react-router-dom';
import { MdOutlineShoppingBag } from "react-icons/md";
import { RiLogoutBoxLine } from "react-icons/ri";
export const Header = ({cart=[],setcart}) => {
    const navigate=useNavigate()
    const[active,setactive]=useState(false)
    const[inputvalue,setinputvalue]=useState("")
    const[profile,setprofile]=useState(false)
    var subtotal=0
    var delivery_charge=50
    const handlecheout=()=>{
       navigate('/checkout/address')
    }
    const handleorder=()=>{
       navigate('/profile')
    }
  return (
    <div>
       
        <div className='header-section'>
            
            <img src={headerlogo}/>
            <div className='header-section-input-section'>
                <input type='text' className='header-input' placeholder='Search for Products....' value={inputvalue} onClick={(e)=>{setinputvalue(e.target.vaue)}}/>
                <div className='header-section-icon'>

                    <span className='header-searchicon'><FaSearch/></span>
                </div>
            </div>
            <span className='header-cart'  onClick={()=>setactive(!active)}><HiOutlineShoppingCart/></span>
            <span className='cart-count' onClick={()=>setactive(!active)}>{cart.length>=0?cart.length:0}</span>
            <div className='header-btn' onClick={()=>{setprofile(!profile)}}><FaUser className='profile-icon'/>Profile</div>
            <div className={profile?"header-profile":"header-profile-active"}>
                    <h1 className='header-profile-remove' onClick={()=>{setprofile(!profile)}}><FaXmark className='hpr-icon'/></h1>
                <div className='header-profile-profile' onClick={handleorder}>
                    <FaUser className='hpp-icon'/>
                    <p className='hpp-heading'>Profile</p>
                </div>
                <div className='header-profile-your-orders' onClick={handleorder}>
                    <MdOutlineShoppingBag className='hpo-icon'/>
                    <p className='hpo-heading'>Your Orders</p>
                </div>
                <div className='header-profile-logout' onClick={handleorder}>
                    <RiLogoutBoxLine className='hpl-icon'/>
                    <p className='hpl-heading'>Logout</p>
               </div>
            </div>
        </div>
        <div className={active?"cart-section":"cart-section-close"}>
            <div className='cs-oneline'>
                <p className='cs-cart'><HiOutlineShoppingCart/></p>
                <p className='cs-mycart'>My Cart({cart.length})</p>
                <p className="cs-close" onClick={()=>setactive(!active)}><FaXmark/></p>
            </div>
                
            <div className='listitems'>
                {cart.map((val)=>(
                    
                <div className='cs-listitems'>
                    
                    <div className='csl-image-section'>
                        <div className='csl-image-halfsection'>
                            <img src={`http://127.0.0.1:8000${val.image}`} className='csl-image'/>
                        </div>
                    </div>
                    <p className='csl-pname'>{val.product_name}</p>
                    <p className='csl-delete' onClick={()=>{setcart(cart.filter(item => item.id !== val.id))}}><RiDeleteBinLine/></p>
                    <p className='csl-pquantity'>{val.quantity}</p>
                    <p className='csl-mrp'><FaIndianRupeeSign className='csl-rupee'/>{val.price}</p>
                    <div className='csl-increment'>
                        <p className='csl-plus' onClick={() => {
                             if (val.count>=2)
                            {
                                setcart(
                                    cart.map(item =>
                                        item.id === val.id
                                            ? { ...item, count: item.count - 1 }
                                            : item
                                    )
                                );

                            }
                            
                        }}>-</p>
                        <p className='csl-count'>{val.count}</p>
                        <p className='csl-minus' onClick={() => {
                           
                            setcart(
                                cart.map(item =>
                                    item.id === val.id
                                        ? { ...item, count: item.count + 1 }
                                        : item
                                )
                            );
                        }}>+</p>
                    </div>
                </div>
                ))}
                
                <div className='cs-empty-section'>
                </div>
            </div>
            <div className='cs-bottom-section'>
                <div className='cs-charges'>
                    <h1 className='cs-subtotal'>Subtotal</h1>
                    <p className='cs-subtotal-price'>{cart.map((item)=>{subtotal+=item.price*item.count})}{subtotal}</p>
                    <h1 className='cs-delivery'>Delivery Charges</h1>
                    <p className='cs-delivery-price'>{subtotal>=500||subtotal==0?delivery_charge=0:delivery_charge=50}</p>
                </div>
                <div className='cs-checkout'>
                    <h1 className='cs-total'>Total</h1>
                    <h1 className='cs-figure'><FaIndianRupeeSign className='cs-total-rupee-sign'/>{subtotal+delivery_charge}</h1>
                    <button className='btn-checkout' onClick={handlecheout}>Checkout</button>
                    <button className='btn-free'>you are<span className='btn-free-msg'>{subtotal>=500?0:500-subtotal}</span> away from<span className='btn-free-msg'>FREE</span> delivery!</button>
                </div>
            </div>
        </div>
    </div>
  )
}
export default Header