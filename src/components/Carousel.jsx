import { useState } from "react";

const Carousel = () => {
  const images = [
    "https://osrjewellers.com/cdn/shop/files/WhatsAppImage2024-06-06at5.27.23PM_1.jpg?v=1717678716",
    "https://assets0.mirraw.com/images/9795541/image_zoom.jpeg?1640496616",
    "https://www.jpearls.com/wp-content/uploads/2025/07/JPJUN-25-002.jpg",
    "https://osrjewellers.com/cdn/shop/files/WhatsAppImage2024-06-06at5.27.23PM_1.jpg?v=1717678716",
    "https://assets0.mirraw.com/images/9795541/image_zoom.jpeg?1640496616",
    "https://www.jpearls.com/wp-content/uploads/2025/07/JPJUN-25-002.jpg",
    "https://osrjewellers.com/cdn/shop/files/WhatsAppImage2024-06-06at5.27.23PM_1.jpg?v=1717678716",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1
    );
  };

  const nextImage = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <>
      <style jsx>{`
        .carousel-container {
          margin-top: 28px;
          margin-left: 125px;
          display: flex;
          flex-direction: column;
        }

        .main-carousel {
          width: 651px;
          height: 739px;
          opacity: 1;
          position: relative;
          overflow: hidden;
          border-radius: 8px;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .thumbnail-section {
          width: 651px;
          height: 110px;
          opacity: 1;
          gap: 12px;
          margin-top: 12px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #f3f4f6;
          border-radius: 8px;
        }

        .thumbnail-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 0 50px;
        }

        .thumbnail-image {
          width: 80px;
          height: 80px;
          position: relative;
          overflow: hidden;
          border-radius: 6px;
          transition: all 0.3s ease;
          border: none;
          cursor: pointer;
          flex-shrink: 0;
        }

        .thumbnail-image.active {
          border: 2px solid #9ca3af;
          transform: scale(0.95);
        }

        .thumbnail-image:hover:not(.active) {
          border: 2px solid #d1d5db;
          transform: scale(1.05);
        }

        .nav-button {
          position: absolute;
          z-index: 10;
          background-color: rgba(31, 41, 55, 0.8);
          color: white;
          padding: 8px;
          border-radius: 50%;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
          border: none;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(4px);
        }

        .nav-button:hover {
          background-color: rgba(55, 65, 81, 0.9);
          transform: scale(1.1);
        }

        .nav-button.left {
          left: 12px;
        }

        .nav-button.right {
          right: 12px;
        }

        @media (min-width: 1025px) {
          .carousel-container {
            margin-top: 28px;
            margin-left: 125px;
          }
          .main-carousel {
            width: 651px;
            height: 739px;
          }
          .thumbnail-section {
            width: 651px;
            height: 110px;
          }
          .thumbnail-image {
            width: 80px;
            height: 80px;
          }
        }

        @media (max-width: 1024px) and (min-width: 769px) {
          .carousel-container {
            margin-top: 2rem;
            margin-left: 2rem;
            margin-right: 2rem;
          }

          .main-carousel {
            width: min(75vw, 600px);
            height: min(75vw * 1.135, 680px);
          }

          .thumbnail-section {
            width: min(75vw, 600px);
            height: min(12vw, 100px);
            gap: 10px;
          }

          .thumbnail-container {
            gap: 10px;
            padding: 0 40px;
          }

          .thumbnail-image {
            width: min(10vw, 70px);
            height: min(10vw, 70px);
          }

          .nav-button {
            padding: 7px;
          }
        }

        @media (max-width: 768px) {
          .carousel-container {
            margin: 1rem;
          }

          .main-carousel {
            width: min(90vw, 450px);
            height: min(90vw * 1.1, 495px);
          }

          .thumbnail-section {
            width: min(90vw, 450px);
            height: min(15vw, 80px);
            gap: 8px;
            margin-top: 1rem;
          }

          .thumbnail-container {
            gap: 6px;
            padding: 0 30px;
          }

          .thumbnail-image {
            width: min(12vw, 50px);
            height: min(12vw, 50px);
          }

          .nav-button {
            padding: 6px;
          }

          .nav-button.left {
            left: 8px;
          }

          .nav-button.right {
            right: 8px;
          }
        }

        @media (max-width: 480px) {
          .carousel-container {
            margin: 0.5rem;
          }

          .main-carousel {
            width: min(95vw, 380px);
            height: min(95vw * 1.05, 400px);
          }

          .thumbnail-section {
            width: min(95vw, 380px);
            height: min(18vw, 70px);
          }

          .thumbnail-container {
            gap: 4px;
            padding: 0 25px;
          }

          .thumbnail-image {
            width: min(15vw, 45px);
            height: min(15vw, 45px);
          }
        }

        @media (max-width: 375px) {
          .carousel-container {
            margin: 0.25rem;
          }

          .main-carousel {
            width: 98vw;
            height: 98vw;
          }

          .thumbnail-section {
            width: 98vw;
            height: 60px;
          }

          .thumbnail-container {
            gap: 3px;
            padding: 0 20px;
            overflow-x: auto;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }

          .thumbnail-container::-webkit-scrollbar {
            display: none;
          }

          .thumbnail-image {
            width: 40px;
            height: 40px;
          }

          .nav-button {
            padding: 5px;
            width: 30px;
            height: 30px;
          }
        }

        .image-counter {
          font-size: clamp(0.75rem, 2vw, 1rem);
          padding: clamp(4px 8px, 1vw 2vw, 8px 16px);
        }

        .dot-indicator {
          width: clamp(8px, 1.5vw, 12px);
          height: clamp(8px, 1.5vw, 12px);
        }

        @media (max-width: 768px) {
          .image-counter {
            bottom: 12px;
          }

          .dot-indicators {
            bottom: 40px;
            gap: 6px;
          }
        }
      `}</style>

      <div className="carousel-container">
        <div className="main-carousel">
          <div
            style={{
              width: "100%",
              height: "100%",
              backgroundColor: "#e5e7eb",
            }}
          >
            <img
              src={images[currentIndex]}
              alt={`carousel-image-${currentIndex}`}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          <div
            className="image-counter"
            style={{
              position: "absolute",
              bottom: "16px",
              left: "50%",
              transform: "translateX(-50%)",
              color: "white",
              fontWeight: "600",
              backgroundColor: "rgba(0, 0, 0, 0.6)",
              borderRadius: "9999px",
              backdropFilter: "blur(4px)",
            }}
          >
            {currentIndex + 1} / {images.length}
          </div>

          <div
            className="dot-indicators"
            style={{
              position: "absolute",
              bottom: "52px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "8px",
              backgroundColor: "rgba(0, 0, 0, 0.3)",
              padding: "6px 12px",
              borderRadius: "20px",
              backdropFilter: "blur(4px)",
            }}
          >
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className="dot-indicator"
                style={{
                  borderRadius: "50%",
                  border: "none",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  backgroundColor:
                    index === currentIndex
                      ? "white"
                      : "rgba(255, 255, 255, 0.5)",
                  transform: index === currentIndex ? "scale(1.3)" : "scale(1)",
                }}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="thumbnail-section">
          <button
            onClick={prevImage}
            className="nav-button left"
            aria-label="Previous Image"
          >
            <svg
              width="12"
              height="12"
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

          <div className="thumbnail-container">
            {images.map((image, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`thumbnail-image ${
                  index === currentIndex ? "active" : ""
                }`}
              >
                <img
                  src={image}
                  alt={`thumbnail-${index}`}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transition: "all 0.3s ease",
                    opacity: index === currentIndex ? 0.3 : 1,
                    filter: index === currentIndex ? "grayscale(70%)" : "none",
                  }}
                />
              </button>
            ))}
          </div>

          <button
            onClick={nextImage}
            className="nav-button right"
            aria-label="Next Image"
          >
            <svg
              width="12"
              height="12"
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
        </div>
      </div>
    </>
  );
};

export default Carousel;
