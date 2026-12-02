import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import './CartItem.css';

const parseCost = (cost) => {
  if (typeof cost === 'number') return cost;
  return parseFloat(String(cost).replace(/[^0-9.]/g, '')) || 0;
};

const CartItem = ({ onContinueShopping }) => {
  const cart = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  const calculateTotalItems = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const calculateTotalAmount = () => {
    return cart
      .reduce((total, item) => total + parseCost(item.cost) * item.quantity, 0)
      .toFixed(2);
  };

  const calculateTotalCost = (item) => {
    return (parseCost(item.cost) * item.quantity).toFixed(2);
  };

  const handleContinueShopping = (e) => {
    if (onContinueShopping) {
      onContinueShopping(e);
    }
  };

  const handleCheckoutShopping = () => {
    setCheckoutNotice(true);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  return (
    <div className="cart-container">
      <div className="cart-summary-header">
        <h2>Shopping Cart</h2>
        <div className="cart-summary-stats">
          <p className="total-plants-count">
            Total Number of Plants: <span>{calculateTotalItems()}</span>
          </p>
          <h3 className="total_cart_amount">
            Total Cart Amount: <span>${calculateTotalAmount()}</span>
          </h3>
        </div>
      </div>

      {cart.length === 0 ? (
        <div className="empty-cart-box">
          <p>Your shopping cart is currently empty.</p>
          <p className="empty-cart-subtext">
            Browse our collection of houseplants to add greenery to your space.
          </p>
        </div>
      ) : (
        <div className="cart-items-list">
          {cart.map((item) => (
            <div className="cart-item" key={item.name}>
              <img className="cart-item-image" src={item.image} alt={item.name} />
              <div className="cart-item-details">
                <div className="cart-item-name">{item.name}</div>
                <div className="cart-item-cost">Unit Price: {item.cost}</div>
                <div className="cart-item-quantity">
                  <button
                    className="cart-item-button cart-item-button-dec"
                    onClick={() => handleDecrement(item)}
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    -
                  </button>
                  <span className="cart-item-quantity-value">{item.quantity}</span>
                  <button
                    className="cart-item-button cart-item-button-inc"
                    onClick={() => handleIncrement(item)}
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    +
                  </button>
                </div>
                <div className="cart-item-total">
                  Total: ${calculateTotalCost(item)}
                </div>
                <button
                  className="cart-item-delete"
                  onClick={() => handleRemove(item)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {checkoutNotice && (
        <div className="checkout-notice" role="status">
          Coming Soon — Online checkout functionality will be added in a future update.
        </div>
      )}

      <div className="continue_shopping_btn">
        <button
          className="get-started-button continue-btn"
          onClick={(e) => handleContinueShopping(e)}
        >
          Continue Shopping
        </button>
        <button
          className="get-started-button checkout-btn"
          onClick={handleCheckoutShopping}
        >
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;
