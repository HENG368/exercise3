import React from "react";

export default function OrderCard({ product, price, quantity, onUpdatequantity }) {
  function handleincrease(){
    onUpdatequantity(product,quantity+1);
  }
  function handledecrease(){
    onUpdatequantity(product,quantity-1);
  }
  return (
    <div className="order">
      <div>
        <h4>{product}</h4>
        <small>${price.toFixed(2)}</small>
      </div>

      <div className="order-quantity">
        <div className="order-button" onClick={handledecrease}>-</div>
        <h4>{quantity}</h4>
        <div className="order-button" onClick={handleincrease}>+</div>
      </div>
    </div>
  );
}
