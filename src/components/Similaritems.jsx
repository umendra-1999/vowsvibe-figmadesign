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
    price: 1999,
    originalPrice: 2999,
    ratingCount: 4,
    bestseller: true,
  },
  {
    id: 5,
    name: "Rose Gold Earrings with alloy",
    price: 1999,
    originalPrice: 2999,
    ratingCount: 4,
    bestseller: true,
  },
  {
    id: 6,
    name: "Rose Gold Earrings with alloy",
    price: 1999,
    originalPrice: 2999,
    ratingCount: 4,
    bestseller: true,
  },
];

const Similaritems = () => {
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

  const mobileProducts = products.slice(0, 4);

  return (
    <div className="similar-items-wrapper">
      <style jsx>{`
        .similar-items-wrapper {
          width: 100vw;
          min-width: 1440px;
          height: 552px;
          position: absolute;
          top: 2121px;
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
          width: 139.45px;
          height: 27px;
          position: absolute;
          top: 32px;
          left: 0px;
          padding: 3px 9px;
          border-top-right-radius: 18px;
          border-bottom-right-radius: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .favorite-button {
          align-self: flex-end;
          margin-bottom: 16px;
          font-size: 20px;
          color: #9ca3af;
          border: none;
          background-color: transparent;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .favorite-button:hover {
          color: #ef4444;
          transform: scale(1.2);
        }

        .product-image-container {
          width: 100%;
          height: 192px;
          background-color: #f9fafb;
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          overflow: hidden;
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
          width: 312px;
          height: 51px;
          position: absolute;
          top: 410px;
          gap: 10px;
          opacity: 1;
          padding: 12px 84px;
          background: #ca8787;
          color: white;
          border-radius: 4px;
          border: none;
          font-weight: 600;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          box-sizing: border-box;
          transition: all 0.3s ease;
        }

        .cart-button:hover {
          background: #b87171;
          transform: translateY(-1px);
        }

        @media (min-width: 1025px) {
          .similar-items-wrapper {
            width: 100vw;
            min-width: 1440px;
            height: 552px;
            position: absolute;
            top: 2121px;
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
        }

        @media (max-width: 1024px) and (min-width: 769px) {
          .similar-items-wrapper {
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

          .badge {
            top: 12px;
            left: 12px;
            background-color: #dc2626;
            color: white;
            font-size: 10px;
            font-weight: 600;
            padding: 4px 8px;
            border-radius: 12px;
            width: auto;
            height: auto;
            border-top-right-radius: 12px;
            border-bottom-right-radius: 12px;
          }

          .favorite-button {
            position: absolute;
            top: 12px;
            right: 12px;
            background: white;
            border: 1px solid #e5e7eb;
            border-radius: 50%;
            width: 28px;
            height: 28px;
            font-size: 14px;
            align-self: auto;
            margin-bottom: 0;
          }

          .product-image-container {
            height: 140px;
            margin-bottom: 12px;
            margin-top: 20px;
          }

          .cart-button {
            position: relative;
            width: 100%;
            height: 36px;
            top: auto;
            margin-top: 8px;
            padding: 8px 12px;
            font-size: 13px;
          }

          .title {
            font-size: 18px;
            margin-bottom: 20px;
          }
        }

        @media (max-width: 768px) {
          .similar-items-wrapper {
            position: relative;
            top: auto;
            left: auto;
            width: 100vw;
            min-width: auto;
            height: auto;
            padding: 1rem;
            margin: 1rem 0;
            overflow-x: hidden;
          }

          .content-container {
            max-width: 100%;
            height: auto;
            overflow-x: hidden;
          }

          .nav-button {
            display: none !important;
          }

          .cards-container {
            display: grid !important;
            grid-template-columns: repeat(2, 1fr) !important;
            grid-template-rows: repeat(2, auto) !important;
            gap: 12px !important;
            padding: 0 !important;
            height: auto !important;
            width: 100% !important;
            max-width: 100% !important;
            box-sizing: border-box !important;
            overflow: hidden !important;
          }

          .product-card {
            width: 100% !important;
            height: auto !important;
            max-width: none !important;
            padding: 12px !important;
            border-radius: 8px !important;
            box-sizing: border-box !important;
            margin: 0 !important;
            position: relative !important;
          }

          .badge {
            top: 12px !important;
            left: 12px !important;
            background-color: #dc2626 !important;
            color: white !important;
            font-size: 10px !important;
            font-weight: 600 !important;
            padding: 4px 8px !important;
            border-radius: 12px !important;
            position: absolute !important;
            z-index: 5 !important;
            width: auto !important;
            height: auto !important;
            border-top-right-radius: 12px !important;
            border-bottom-right-radius: 12px !important;
          }

          .favorite-button {
            position: absolute !important;
            top: 12px !important;
            right: 12px !important;
            background: white !important;
            border: 1px solid #e5e7eb !important;
            border-radius: 50% !important;
            width: 28px !important;
            height: 28px !important;
            font-size: 14px !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            align-self: auto !important;
            margin-bottom: 0 !important;
          }

          .product-image-container {
            height: 120px !important;
            margin-bottom: 8px !important;
            margin-top: 20px !important;
          }

          .product-name {
            font-size: 13px !important;
            margin-bottom: 6px !important;
          }

          .product-price {
            font-size: 14px !important;
            margin-bottom: 3px !important;
          }

          .original-price {
            font-size: 11px !important;
          }

          .rating {
            display: none !important;
          }

          .cart-button {
            position: relative !important;
            width: 100% !important;
            height: 36px !important;
            top: auto !important;
            margin-top: 8px !important;
            padding: 8px 12px !important;
            font-size: 13px !important;
          }

          .title {
            font-size: 16px !important;
            margin-bottom: 16px !important;
          }
        }

        @media (max-width: 480px) {
          .similar-items-wrapper {
            padding: 0.75rem 0.5rem;
          }

          .cards-container {
            gap: 8px !important;
          }

          .product-card {
            padding: 8px !important;
          }

          .product-image-container {
            height: 100px !important;
            margin-top: 16px !important;
          }

          .badge {
            font-size: 9px !important;
            padding: 3px 6px !important;
          }

          .favorite-button {
            width: 24px !important;
            height: 24px !important;
            font-size: 12px !important;
          }

          .cart-button {
            height: 32px !important;
            font-size: 12px !important;
          }

          .title {
            font-size: 14px !important;
            margin-bottom: 12px !important;
          }
        }
      `}</style>

      <h2 className="title">You Might also like</h2>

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
          {typeof window !== "undefined" && window.innerWidth <= 768
            ? mobileProducts.map((product, index) => (
                <form
                  key={`${product.id}-${index}`}
                  onSubmit={(e) => {
                    e.preventDefault();
                    alert(`Added "${product.name}" to cart.`);
                  }}
                  className="product-card"
                >
                  {product.bestseller && (
                    <div className="badge">BestSeller</div>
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
                      src="/images/image4.jpeg"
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

                  <div className="rating">(N)</div>

                  <button type="submit" className="cart-button">
                    Move to Bag
                  </button>
                </form>
              ))
            : visibleProducts.map((product, index) => (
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
                      <img
                        src={img1}
                        alt="Badge"
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                        }}
                      />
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
                      src="/images/image4.jpeg"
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

                  <div className="rating">({product.ratingCount})</div>

                  <button type="submit" className="cart-button">
                    Add to Cart
                  </button>
                </form>
              ))}
        </div>
      </div>
    </div>
  );
};

export default Similaritems;
