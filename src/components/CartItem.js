import React from 'react'
import FormatPrice from '../Helpers/FormatPrice';
import CartAmountToggle from './CartAmountToggle';
import {FaTrash} from "react-icons/fa";
import { useCartContext } from '../context/cart_context';

const CartItem = ({price, id, name, image, amount, thumbnail}) => {

   const {removeItem, setIncrement, setDecrement} =  useCartContext();

// const setDecrease = () =>  {
//     amount > 1 ? setAmount(amount-1) : setAmount(1);
// }
// const setIncrease = () =>  {
//   amount < stock ? setAmount(amount + 1) : setAmount(stock);
// }
return (
<div className="cart_heading, grid grid-five-column">
   <div className="cart-image--name">
      <figure>
         <img src={image} alt={id}/>
      </figure>
      <div>
         {name}
      </div>
   </div>
   {/* Price */}
   <div className='cart-hide'>
      <p>
         <FormatPrice price={price}/>
      </p>
   </div>
   {/* Quantity */}
   <div>
      <CartAmountToggle 
         amount={amount} 
         setIncrease={() => setIncrement(id)} 
         setDecrease={() => setDecrement(id)}
         />
   </div>
   {/* Sub Total  */} 
   <div className='cart-hide'>
      <p>
         <FormatPrice price={price * amount}/>
      </p>
   </div>
   {/* Remove Icon  */}
   <div>
      <FaTrash className='remove_icon' onClick={()=>removeItem(id)}/>
   </div>
</div>
)
}
export default CartItem