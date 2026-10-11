import { useState } from "react";
import QRCode from "react-qr-code";

function PhonePeQR({cart}) {
  {console.log(cart)}
  var delivery_charge=50;
  const upiId = "6304869167@ybl"; // Replace with your UPI ID
  var amount=0
  {cart.map((e)=>{amount+=e.price*e.count})}
  const merchantName = "Victory Bazar";
  const upiLink =
  `upi://pay?pa=${upiId}&pn=${encodeURIComponent(merchantName)}&am=${amount>=500?amount:amount+delivery_charge}&cu=INR`;
  return (
    <div>
      <QRCode value={upiLink} size={150} />
    </div>
  );
}

export default PhonePeQR;