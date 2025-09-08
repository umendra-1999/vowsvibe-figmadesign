import React, { useState } from "react";
import img1 from "../assets/1.svg";

const products = [
  {
    id: 1,
    name: "Rose Gold Earrings with alloy",
    price: 1999,
    originalPrice: 2999,
    ratingCount: 4,
    bestseller: true,
  },
  {
    id: 2,
    name: "Rose Gold Earrings with alloy",
    price: 1999,
    originalPrice: 2999,
    ratingCount: 4,
    bestseller: true,
  },
  {
    id: 3,
    name: "Rose Gold Earrings with alloy",
    price: 1999,
    originalPrice: 2999,
    ratingCount: 4,
    bestseller: true,
  },
  {
    id: 4,
    name: "Rose Gold Earrings with alloy",
    price: 2999,
    originalPrice: 3999,
    ratingCount: 4,
    bestseller: true,
  },
  {
    id: 5,
    name: "Rose Gold Earrings with alloy",
    price: 2999,
    originalPrice: 3999,
    ratingCount: 4,
    bestseller: true,
  },
];

const Toppicks = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const cardsToShow = 4;

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex + cardsToShow >= products.length ? 0 : prevIndex + cardsToShow
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0
        ? Math.max(0, products.length - cardsToShow)
        : Math.max(0, prevIndex - cardsToShow)
    );
  };

  const visibleProducts = products.slice(
    currentIndex,
    currentIndex + cardsToShow
  );

  return (
    <>
      <style jsx>{`
        .toppicks-container {
          width: 100vw;
          min-width: 1440px;
          height: 552px;
          position: absolute;
          top: 2715px;
          left: 0px;
          opacity: 1;
          gap: 40px;
          padding: 24px 16px;
          display: flex;
          flex-direction: column;
          align-items: center;
          box-sizing: border-box;
        }

        .title {
          text-align: center;
          font-size: 20px;
          font-weight: 600;
          margin-bottom: 24px;
          color: #374151;
        }

        .content-container {
          position: relative;
          width: 100%;
          max-width: 1440px;
          height: 461px;
        }

        .nav-button {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background-color: white;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          border-radius: 50%;
          padding: 8px;
          border: none;
          cursor: pointer;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }

        .nav-button:hover {
          transform: translateY(-50%) scale(1.1);
          box-shadow: 0 6px 12px -2px rgba(0, 0, 0, 0.15);
        }

        .nav-button.left {
          left: 0px;
        }

        .nav-button.right {
          right: 0px;
        }

        .cards-container {
          width: 100%;
          height: 461px;
          opacity: 1;
          display: flex;
          gap: 15px;
          padding: 0 48px;
          overflow: hidden;
          box-sizing: border-box;
          justify-content: center;
          align-items: center;
        }

        .product-card {
          width: 311.47px;
          height: 461px;
          opacity: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          background-color: white;
          border-radius: 6px;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
          padding: 16px;
          border: 1px solid #e5e7eb;
          flex-shrink: 0;
          position: relative;
          box-sizing: border-box;
          transition: all 0.3s ease;
        }

        .product-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 16px 0 rgba(0, 0, 0, 0.1);
        }

        .badge {
          position: absolute;
          top: 8px;
          left: 8px;
          background-color: #dc2626;
          color: white;
          font-size: 10px;
          font-weight: 600;
          padding: 4px 8px;
          border-radius: 12px;
          z-index: 5;
        }

        .favorite-button {
          position: absolute;
          top: 8px;
          right: 8px;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 50%;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          color: #6b7280;
          font-size: 16px;
          transition: all 0.3s ease;
          z-index: 5;
        }

        .favorite-button:hover {
          color: #ef4444;
          border-color: #ef4444;
          transform: scale(1.1);
        }

        .product-image-container {
          width: 100%;
          height: 192px;
          background-color: #f9fafb;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
          overflow: hidden;
          position: relative;
        }

        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 6px;
          transition: transform 0.3s ease;
        }

        .product-card:hover .product-image {
          transform: scale(1.05);
        }

        .product-name {
          font-size: 14px;
          font-weight: 500;
          text-align: center;
          margin-bottom: 8px;
          color: #374151;
          line-height: 1.3;
        }

        .product-price {
          font-size: 16px;
          font-weight: 700;
          color: #111827;
          margin-bottom: 4px;
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .original-price {
          text-decoration: line-through;
          color: #9ca3af;
          font-size: 12px;
          font-weight: 400;
        }

        .rating {
          font-size: 12px;
          color: #9ca3af;
          margin-bottom: 16px;
        }

        .cart-button {
          width: 100%;
          height: 40px;
          background: #ca8787;
          color: white;
          border-radius: 6px;
          border: none;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.3s ease;
          margin-top: auto;
        }

        .cart-button:hover {
          background: #b87171;
          transform: translateY(-1px);
        }

        @media (min-width: 1025px) {
          .toppicks-container {
            width: 100vw;
            min-width: 1440px;
            height: 552px;
            position: absolute;
            top: 2715px;
            left: 0px;
            padding: 24px 16px;
          }

          .content-container {
            max-width: 1440px;
            height: 461px;
          }

          .cards-container {
            gap: 15px;
            padding: 0 48px;
            display: flex;
          }

          .product-card {
            width: 311.47px;
            height: 461px;
          }

          .badge {
            width: 139.45px;
            height: 27px;
            position: absolute;
            top: 32px;
            left: 0px;
            padding: 3px 9px;
            border-top-right-radius: 18px;
            border-bottom-right-radius: 18px;
            border-radius: 0;
            background: transparent;
            color: initial;
            font-size: initial;
            font-weight: initial;
          }

          .favorite-button {
            position: relative;
            top: auto;
            right: auto;
            align-self: flex-end;
            margin-bottom: 16px;
            font-size: 20px;
            color: #9ca3af;
            border: none;
            background-color: transparent;
            border-radius: 0;
            width: auto;
            height: auto;
          }

          .product-image-container {
            height: 192px;
            margin-bottom: 16px;
          }

          .cart-button {
            width: 312px;
            height: 51px;
            position: absolute;
            top: 410px;
            margin-top: 0;
            padding: 12px 84px;
            border-radius: 4px;
            font-size: 16px;
          }
        }

        @media (max-width: 1024px) and (min-width: 769px) {
          .toppicks-container {
            position: relative;
            top: auto;
            left: auto;
            width: 100vw;
            min-width: auto;
            height: auto;
            padding: 2rem 1rem;
            margin: 2rem 0;
          }

          .content-container {
            max-width: 100%;
            height: auto;
          }

          .nav-button {
            display: none;
          }

          .cards-container {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
            padding: 0;
            height: auto;
          }

          .product-card {
            width: 100%;
            height: auto;
            min-height: 320px;
            padding: 12px;
          }

          .product-image-container {
            height: 140px;
            margin-bottom: 12px;
          }

          .title {
            font-size: 18px;
            margin-bottom: 20px;
          }
        }

        @media (max-width: 768px) {
          .toppicks-container {
            display: none !important;
          }
        }
      `}</style>

      <div className="toppicks-container">
    
        <h2 className="title">Top Picks</h2>

     
        <div className="content-container">
        
          <button
            aria-label="Previous"
            onClick={prevSlide}
            className="nav-button left"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M15 18L9 12L15 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

         
          <button
            aria-label="Next"
            onClick={nextSlide}
            className="nav-button right"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M9 18L15 12L9 6"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          
          <div className="cards-container">
            {(window.innerWidth <= 1024 ? products : visibleProducts).map(
              (product, index) => (
                <form
                  key={`${product.id}-${index}`}
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert(`Added "${product.name}" to cart.`);
                  }}
                  className="product-card"
                >
               
                  {product.bestseller && (
                    <div className="badge">
                      {window.innerWidth <= 1024 ? (
                        "BestSeller"
                      ) : (
                        <img
                          src={img1}
                          alt="Badge"
                          style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "contain",
                          }}
                        />
                      )}
                    </div>
                  )}

                
                  <button
                    type="button"
                    aria-label="Favorite"
                    className="favorite-button"
                  >
                    ♡
                  </button>

                  <div className="product-image-container">
                    <img
                      src="/images/image2.jpeg"
                      alt={product.name}
                      className="product-image"
                    />
                  </div>

                 
                  <h3 className="product-name">{product.name}</h3>

                  <div className="product-price">
                    ₹{product.price}
                    <span className="original-price">
                      ₹{product.originalPrice}
                    </span>
                  </div>

                 
                  {window.innerWidth > 768 && (
                    <div className="rating">({product.ratingCount})</div>
                  )}

                 
                  <button type="submit" className="cart-button">
                    {window.innerWidth <= 1024 ? "Move to Bag" : "Add to Cart"}
                  </button>
                </form>
              )
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Toppicks;
