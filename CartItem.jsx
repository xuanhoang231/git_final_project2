import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';

const CartItem = ({ onNavigate }) => {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, amount: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, amount: item.quantity - 1 }));
    } else {
      dispatch(removeItem({ name: item.name }));
    }
  };

  const handleDelete = (item) => {
    dispatch(removeItem({ name: item.name }));
  };

  const calculateTotalCost = (item) => {
    return item.cost * item.quantity;
  };

  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => total + calculateTotalCost(item), 0);
  };

  return (
    <div className="cart-container">
      <h2>Shopping Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          <div className="cart-summary">
            <h3>Total Cart Amount: ${calculateTotalAmount()}</h3>
          </div>
          <div className="cart-items-list">
            {cartItems.map((item, index) => (
              <div key={index} className="cart-item">
                <div className="cart-item-info">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <h4>{item.name}</h4>
                    <p>Unit Price: ${item.cost}</p>
                  </div>
                </div>
                <div className="cart-item-quantity">
                  <button onClick={() => handleDecrement(item)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => handleIncrement(item)}>+</button>
                </div>
                <div className="cart-item-total">
                  <p>Total: ${calculateTotalCost(item)}</p>
                </div>
                <button className="cart-item-delete" onClick={() => handleDelete(item)}>
                  Delete
                </button>
              </div>
            ))}
          </div>
        </>
      )}
      <div className="cart-actions">
        <button className="continue-shopping-btn" onClick={() => onNavigate('products')}>
          Continue Shopping
        </button>
        <button className="checkout-btn" onClick={() => alert('Coming Soon!')}>
          Checkout
        </button>
      </div>
    </div>
  );
};

export default CartItem;
