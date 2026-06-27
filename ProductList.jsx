import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';

const products = [
  {
    category: "Air Purifying",
    items: [
      { id: 1, name: "Snake Plant", price: 15, image: "https://images.unsplash.com/photo-1593482892290-f54927eba714?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 2, name: "Spider Plant", price: 12, image: "https://images.unsplash.com/photo-1603507115865-c7e6c4664720?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 3, name: "Peace Lily", price: 18, image: "https://images.unsplash.com/photo-1593696954577-ab3d39317b97?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 4, name: "Boston Fern", price: 14, image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 5, name: "Rubber Plant", price: 20, image: "https://images.unsplash.com/photo-1605553926830-1c3905e3f360?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 6, name: "Aloe Vera", price: 10, image: "https://images.unsplash.com/photo-1596547609652-9cb5d8d7692e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" }
    ]
  },
  {
    category: "Low Light",
    items: [
      { id: 7, name: "ZZ Plant", price: 22, image: "https://images.unsplash.com/photo-1600608684724-5d985a216f46?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 8, name: "Pothos", price: 11, image: "https://images.unsplash.com/photo-1597845704975-f8eaabaf95fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 9, name: "Cast Iron Plant", price: 25, image: "https://images.unsplash.com/photo-1613941785501-16da94eaf1a6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 10, name: "Chinese Evergreen", price: 19, image: "https://images.unsplash.com/photo-1610444585141-8bf88da53f93?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 11, name: "Parlor Palm", price: 16, image: "https://images.unsplash.com/photo-1614594805320-e69df20015ee?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 12, name: "Philodendron", price: 14, image: "https://images.unsplash.com/photo-1602058284617-64cc15312014?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" }
    ]
  },
  {
    category: "Succulents",
    items: [
      { id: 13, name: "Jade Plant", price: 12, image: "https://images.unsplash.com/photo-1509423350716-97f9360b4e09?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 14, name: "Echeveria", price: 8, image: "https://images.unsplash.com/photo-1512428813834-c702c7702b78?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 15, name: "Zebra Haworthia", price: 9, image: "https://images.unsplash.com/photo-1602061033230-0eb5231c5101?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 16, name: "String of Pearls", price: 15, image: "https://images.unsplash.com/photo-1601243702133-fb03986ec3d6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 17, name: "Burro's Tail", price: 14, image: "https://images.unsplash.com/photo-1616428741369-026d36e84cfb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" },
      { id: 18, name: "Panda Plant", price: 10, image: "https://images.unsplash.com/photo-1528659170311-85bba437ba3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=60" }
    ]
  }
];

const ProductList = () => {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const handleAddToCart = (product) => {
    dispatch(addItem({ name: product.name, image: product.image, cost: product.price }));
  };

  const isAddedToCart = (productName) => {
    return cartItems.some((item) => item.name === productName);
  };

  return (
    <div className="product-list">
      {products.map((categoryGroup, index) => (
        <div key={index} className="category">
          <h2>{categoryGroup.category}</h2>
          <div className="plant-grid">
            {categoryGroup.items.map((product) => (
              <div key={product.id} className="plant-card">
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>${product.price}</p>
                <button
                  className="add-to-cart-btn"
                  onClick={() => handleAddToCart(product)}
                  disabled={isAddedToCart(product.name)}
                >
                  {isAddedToCart(product.name) ? 'Added to Cart' : 'Add to Cart'}
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
