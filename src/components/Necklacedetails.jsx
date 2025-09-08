import React, { useState } from "react";

const Necklacedetails = () => {
  const [pincode, setPincode] = useState("");
  const [pincodeChecked, setPincodeChecked] = useState(false);

  const handleCheckPincode = () => {
    setPincodeChecked(true);
  };

  return (
    <>
      <style jsx>{`
        .necklace-details-container {
          padding: 1.5rem;
          border: 1px solid #d1d5db;
          border-radius: 0.375rem;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1);
          background-color: white;
          width: 626px;
          height: 1730px;
          margin-top: -23px;
          margin-left: 22px;
          opacity: 1;
          position: absolute;
          top: 234px;
          left: 798px;
        }

        @media (min-width: 1025px) {
          .necklace-details-container {
            width: 626px;
            height: 1730px;
            margin-top: -23px;
            margin-left: 22px;
            position: absolute;
            top: 234px;
            left: 798px;
          }
        }

        @media (max-width: 1024px) and (min-width: 769px) {
          .necklace-details-container {
            position: relative;
            top: auto;
            left: auto;
            width: min(85vw, 550px);
            height: auto;
            margin: 2rem auto;
            max-width: 550px;
          }
        }

        @media (max-width: 768px) {
          .necklace-details-container {
            position: relative;
            top: auto;
            left: auto;
            width: min(95vw, 480px);
            height: auto;
            margin: 1rem;
            padding: 1rem;
          }
        }

        /* Mobile Medium */
        @media (max-width: 480px) {
          .necklace-details-container {
            width: 95vw;
            margin: 0.5rem;
            padding: 0.75rem;
          }
        }

        /* Mobile Small */
        @media (max-width: 375px) {
          .necklace-details-container {
            width: 98vw;
            margin: 0.25rem;
            padding: 0.5rem;
          }
        }

        /* Responsive typography and spacing */
        .product-title {
          font-size: clamp(1.125rem, 4vw, 1.25rem);
          line-height: 1.3;
        }

        .product-subtitle {
          font-size: clamp(0.875rem, 2.5vw, 1rem);
        }

        .pricing-main {
          font-size: clamp(1.5rem, 5vw, 2rem);
        }

        .pricing-original {
          font-size: clamp(1rem, 3vw, 1.25rem);
        }

        .feature-icon {
          font-size: clamp(1.25rem, 4vw, 1.875rem);
        }

        .feature-text {
          font-size: clamp(0.75rem, 2vw, 0.875rem);
        }

        .action-buttons {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }

        .action-button {
          flex: 1;
          padding: 0.75rem 1rem;
          font-weight: 600;
          border-radius: 0.375rem;
          transition: all 0.3s ease;
          font-size: clamp(0.875rem, 2.5vw, 1rem);
          min-height: 48px;
        }

        @media (max-width: 640px) {
          .action-buttons {
            flex-direction: column;
          }
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 0.75rem;
          margin-bottom: 1.25rem;
        }

        @media (max-width: 480px) {
          .features-grid {
            grid-template-columns: 1fr;
            gap: 0.5rem;
          }
        }

        .review-images {
          display: flex;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .review-image {
          width: clamp(3rem, 8vw, 4rem);
          height: clamp(3rem, 8vw, 4rem);
          background-color: #d1d5db;
          border-radius: 0.375rem;
        }
      `}</style>

      <div className="necklace-details-container">
        <h2 className="product-title font-semibold text-gray-800 mb-1">
          Gold-Plated Pearls Necklace
        </h2>
        <p className="product-subtitle text-gray-400 mb-3">
          Made with 925 Silver
        </p>

        <div className="flex items-center gap-2 mb-3">
          <div className="bg-green-600 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
            4.1 ⭐
          </div>
          <span className="text-gray-500 text-sm">(23)</span>
        </div>

        <div className="mb-4 flex items-baseline gap-2 flex-wrap">
          <span className="pricing-main font-bold text-gray-900">₹1,600</span>
          <span className="pricing-original line-through text-gray-400 font-normal">
            ₹2,000
          </span>
          <span className="text-green-600 font-semibold text-sm">
            (20% off)
          </span>
        </div>

        <div className="action-buttons">
          <button
            className="action-button border-2 border-rose-300 text-rose-300 bg-transparent hover:bg-rose-50"
            style={{
              transition: "all 0.3s ease",
            }}
          >
            ADD TO CART
          </button>
          <button
            className="action-button bg-rose-300 text-white border-2 border-rose-300 hover:bg-rose-400"
            style={{
              transition: "all 0.3s ease",
            }}
          >
            BUY NOW
          </button>
        </div>

        <div className="features-grid">
          <div className="flex items-center gap-2 text-gray-600">
            <span className="feature-icon">📦</span>
            <span className="feature-text">Easy 30 Day Return</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <span className="feature-icon">⚡</span>
            <span className="feature-text">925 Silver Plating</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <span className="feature-icon">🛡️</span>
            <span className="feature-text">6- Month Warranty</span>
          </div>
          <div className="flex items-center gap-2 text-gray-600">
            <span className="feature-icon">🏆</span>
            <span className="feature-text">Premium Gold</span>
          </div>
        </div>

        <div className="mb-4 flex justify-between items-center text-sm text-gray-800">
          <p>
            <strong>Offers</strong>{" "}
            <span className="text-gray-400">2 available</span>
          </p>
          <button className="text-rose-400 font-semibold hover:underline">
            Check
          </button>
        </div>

        <p className="text-xs text-gray-600 italic mb-4">
          Coupon can be applied at checkout
        </p>

        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Estimated Delivery Time
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter Pincode"
              value={pincode}
              onChange={(e) => {
                setPincode(e.target.value);
                setPincodeChecked(false);
              }}
              className="flex-grow border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-rose-300 focus:ring-1 focus:ring-rose-300"
              style={{
                minHeight: "40px",
              }}
            />
            <button
              onClick={handleCheckPincode}
              className="text-rose-400 font-semibold text-sm hover:underline px-2"
              style={{
                minWidth: "60px",
              }}
            >
              Check
            </button>
          </div>
          {pincodeChecked && (
            <p className="text-xs text-rose-500 mt-2">
              Delivery available to {pincode}
            </p>
          )}
        </div>

        <hr className="border-gray-300 mb-4" />

        <section className="mb-4 text-gray-700">
          <h3 className="font-semibold mb-3 text-gray-800 text-base">
            Product Description
          </h3>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span className="text-sm">
                <strong>Material:</strong> 925 Sterling Silver
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span className="text-sm">
                <strong>Plating:</strong> 18K Gold
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span className="text-sm">
                <strong>Weight:</strong> 10 grams
              </span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-green-600 mt-1">✓</span>
              <span className="text-sm">
                <strong>Stone Type:</strong> Premium Jerkin
              </span>
            </div>
          </div>
        </section>

        <section className="mb-4 text-gray-700">
          <h3 className="font-semibold mb-2 text-gray-800 text-base">
            Shipping
          </h3>
          <p className="text-sm">
            Get it by{" "}
            <span className="text-rose-400 font-semibold">25 Sept</span>
          </p>
        </section>

        <hr className="border-gray-300 mb-4" />

        <section>
          <h3 className="font-semibold mb-4 text-gray-800 text-base">
            Customer Ratings
          </h3>
          <div className="space-y-6">
            <div className="flex items-start gap-3">
              <span className="text-gray-500 text-xl leading-none">😊</span>
              <div className="flex-1">
                <p className="font-bold text-gray-900 text-sm">Anu</p>
                <p className="text-xs text-gray-400 mb-3">15/08/24</p>
                <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                  Such a gorgeous necklace. Got many compliments as well.
                  Absolutely loved it
                </p>
                <div className="review-images">
                  <div className="review-image"></div>
                  <div className="review-image"></div>
                </div>
              </div>
            </div>

            <hr className="border-rose-300 my-4" />

            <div className="flex items-start gap-3">
              <span className="text-gray-500 text-xl leading-none">😊</span>
              <div className="flex-1">
                <p className="font-bold text-gray-900 text-sm">Anu</p>
                <p className="text-xs text-gray-400 mb-3">15/08/24</p>
                <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                  Look Beautiful😻❤️❤️❤️ Go for it girls😍💝💐 the quality is
                  good..
                </p>
                <div className="review-images">
                  <div className="review-image"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Necklacedetails;
