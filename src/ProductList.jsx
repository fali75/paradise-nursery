import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import './ProductList.css';

import snakePlantImg from './assets/plants/snake-plant.jpg';
import spiderPlantImg from './assets/plants/spider-plant.jpg';
import peaceLilyImg from './assets/plants/peace-lily.jpg';
import bostonFernImg from './assets/plants/boston-fern.png';
import rubberPlantImg from './assets/plants/rubber-plant.jpg';
import aloeVeraImg from './assets/plants/aloe-vera.png';

import lavenderImg from './assets/plants/lavender.jpg';
import jasmineImg from './assets/plants/jasmine.jpg';
import rosemaryImg from './assets/plants/rosemary.jpg';
import mintImg from './assets/plants/mint.jpg';
import lemonBalmImg from './assets/plants/lemon-balm.jpg';
import eucalyptusImg from './assets/plants/eucalyptus.jpg';

import zzPlantImg from './assets/plants/zz-plant.jpg';
import pothosImg from './assets/plants/pothos.jpg';
import jadePlantImg from './assets/plants/jade-plant.jpg';
import castIronPlantImg from './assets/plants/cast-iron-plant.jpg';
import haworthiaImg from './assets/plants/haworthia.jpg';
import chineseEvergreenImg from './assets/plants/chinese-evergreen.jpg';

function ProductList({ onHomeClick }) {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      plants: [
        {
          name: 'Snake Plant',
          image: snakePlantImg,
          description: 'Produces oxygen at night and filters indoor air effortlessly.',
          cost: '$15',
        },
        {
          name: 'Spider Plant',
          image: spiderPlantImg,
          description: 'Filters formaldehyde and xylene while thriving in bright indirect light.',
          cost: '$12',
        },
        {
          name: 'Peace Lily',
          image: peaceLilyImg,
          description: 'Removes mold spores and purifies the air with elegant white blooms.',
          cost: '$18',
        },
        {
          name: 'Boston Fern',
          image: bostonFernImg,
          description: 'Adds natural humidity and lush feathery fronds to living spaces.',
          cost: '$20',
        },
        {
          name: 'Rubber Plant',
          image: rubberPlantImg,
          description: 'Glossy dark foliage that absorbs airborne toxins with minimal fuss.',
          cost: '$24',
        },
        {
          name: 'Aloe Vera',
          image: aloeVeraImg,
          description: 'Purifies air and provides soothing gel right from its succulent leaves.',
          cost: '$14',
        },
      ],
    },
    {
      category: 'Aromatic Fragrant Plants',
      plants: [
        {
          name: 'Lavender',
          image: lavenderImg,
          description: 'Calming floral scent that promotes relaxation and restful sleep.',
          cost: '$20',
        },
        {
          name: 'Jasmine',
          image: jasmineImg,
          description: 'Sweet, uplifting fragrance from delicate star-shaped white blossoms.',
          cost: '$18',
        },
        {
          name: 'Rosemary',
          image: rosemaryImg,
          description: 'Invigorating pine-like aroma ideal for sunny kitchen windowsills.',
          cost: '$15',
        },
        {
          name: 'Mint',
          image: mintImg,
          description: 'Crisp, refreshing scent and vibrant foliage perfect for indoor pots.',
          cost: '$12',
        },
        {
          name: 'Lemon Balm',
          image: lemonBalmImg,
          description: 'Bright citrus fragrance when gently brushed, uplifting any room.',
          cost: '$14',
        },
        {
          name: 'Eucalyptus',
          image: eucalyptusImg,
          description: 'Spa-like herbal aroma with striking silvery-blue rounded leaves.',
          cost: '$22',
        },
      ],
    },
    {
      category: 'Low Maintenance Plants',
      plants: [
        {
          name: 'ZZ Plant',
          image: zzPlantImg,
          description: 'Thrives in low light and requires watering only every few weeks.',
          cost: '$25',
        },
        {
          name: 'Pothos',
          image: pothosImg,
          description: 'Fast-growing trailing vines that forgive occasional missed waterings.',
          cost: '$14',
        },
        {
          name: 'Jade Plant',
          image: jadePlantImg,
          description: 'Classic lucky succulent with sturdy stems and plump glossy leaves.',
          cost: '$16',
        },
        {
          name: 'Cast Iron Plant',
          image: castIronPlantImg,
          description: 'Nearly indestructible foliage built for dim corners and busy schedules.',
          cost: '$26',
        },
        {
          name: 'Haworthia Zebra',
          image: haworthiaImg,
          description: 'Compact striped succulent suited for desks, shelves, and bright spots.',
          cost: '$13',
        },
        {
          name: 'Chinese Evergreen',
          image: chineseEvergreenImg,
          description: 'Patterned tropical leaves that adapt gracefully to indoor conditions.',
          cost: '$21',
        },
      ],
    },
  ];

  const calculateTotalQuantity = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const isPlantInCart = (plantName) => {
    return cartItems.some((item) => item.name === plantName);
  };

  const handleHomeClick = (e) => {
    e.preventDefault();
    setShowCart(false);
    if (onHomeClick) {
      onHomeClick();
    }
  };

  const handlePlantsClick = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleCartClick = (e) => {
    e.preventDefault();
    setShowCart(true);
  };

  const handleContinueShopping = (e) => {
    e.preventDefault();
    setShowCart(false);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({
      ...prevState,
      [plant.name]: true,
    }));
  };

  const totalItems = calculateTotalQuantity();

  return (
    <div className="product-page">
      <nav className="navbar">
        <div className="navbar-brand">
          <a href="#home" onClick={handleHomeClick} className="brand-link">
            <span className="brand-logo" aria-hidden="true">
              🌿
            </span>
            <div className="brand-text">
              <h3>Paradise Nursery</h3>
              <span>Where Green Meets Serenity</span>
            </div>
          </a>
        </div>

        <div className="navbar-links">
          <a
            href="#home"
            onClick={handleHomeClick}
            className="nav-link"
          >
            Home
          </a>
          <a
            href="#plants"
            onClick={handlePlantsClick}
            className={`nav-link ${!showCart ? 'active' : ''}`}
          >
            Plants
          </a>
          <a
            href="#cart"
            onClick={handleCartClick}
            className={`nav-link cart-nav-link ${showCart ? 'active' : ''}`}
            aria-label={`Shopping Cart with ${totalItems} items`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 256 256"
              className="cart-icon"
              aria-hidden="true"
            >
              <circle cx="80" cy="216" r="14" fill="currentColor" />
              <circle cx="184" cy="216" r="14" fill="currentColor" />
              <path
                d="M42.3,72H221.7l-26.4,92.4A15.9,15.9,0,0,1,179.9,176H84.1a15.9,15.9,0,0,1-15.4-11.6L32.5,37.8A8,8,0,0,0,24.8,32H8"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="16"
              />
            </svg>
            <span className="cart-label">Cart</span>
            <span className="cart-quantity-count" data-testid="cart-count">
              {totalItems}
            </span>
          </a>
        </div>
      </nav>

      {!showCart ? (
        <main className="product-grid-container">
          <header className="catalog-hero">
            <h1>Our Houseplant Collection</h1>
            <p>
              Explore hand-picked houseplants grouped by care style and natural benefits.
            </p>
          </header>

          {plantsArray.map((category) => (
            <section key={category.category} className="category-section">
              <div className="category-header">
                <h2 className="category-title">{category.category}</h2>
              </div>

              <div className="product-list">
                {category.plants.map((plant) => {
                  const alreadyInCart = isPlantInCart(plant.name);
                  const isDisabled = alreadyInCart && (addedToCart[plant.name] || alreadyInCart);

                  return (
                    <article className="product-card" key={plant.name}>
                      <div className="product-image-wrapper">
                        <img
                          className="product-image"
                          src={plant.image}
                          alt={plant.name}
                          loading="lazy"
                        />
                      </div>
                      <div className="product-card-body">
                        <h3 className="product-title">{plant.name}</h3>
                        <p className="product-description">{plant.description}</p>
                        <div className="product-footer">
                          <span className="product-price">{plant.cost}</span>
                          <button
                            className={`product-button ${isDisabled ? 'added-to-cart' : ''}`}
                            onClick={() => handleAddToCart(plant)}
                            disabled={isDisabled}
                          >
                            {isDisabled ? 'Added to Cart' : 'Add to Cart'}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </main>
      ) : (
        <CartItem onContinueShopping={handleContinueShopping} />
      )}
    </div>
  );
}

export default ProductList;
