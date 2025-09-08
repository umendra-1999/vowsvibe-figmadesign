import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  FaChevronDown,
  FaHeart,
  FaShoppingBag,
  FaBars,
  FaTimes,
  FaPlus,
  FaUser,
} from "react-icons/fa";
import { HiOutlineArrowNarrowRight } from "react-icons/hi";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <>
      <div
        className="w-full h-[43px] flex items-center justify-center"
        style={{ backgroundColor: "#CA8787" }}
      >
        <h1 className="text-white text-center text-sm sm:text-base md:text-lg font-medium px-2">
          50% off on all items till 23 Jan
        </h1>
      </div>

      <header
        className="w-full h-[85px] flex items-center justify-center px-4 sm:px-8 lg:px-[126px]"
        style={{ backgroundColor: "#FAF9F6" }}
      >
        <div className="w-full max-w-[1293px] h-[40px] flex items-center justify-between">
          <div className="lg:hidden">
            <button
              onClick={toggleMobileMenu}
              className="p-2 text-gray-700 hover:text-gray-900 transition-colors"
            >
              {isMobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>

          <div className="flex-shrink-0">
            <Link
              to="/"
              className="text-[30px] font-bold leading-none tracking-normal"
              style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 700 }}
            >
              LOGO
            </Link>
          </div>

          <nav className="hidden lg:flex items-center gap-8">
            <Link
              className="flex items-center text-[16px] font-normal leading-none tracking-normal hover:text-gray-600 transition-colors"
              style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 400 }}
              to="/collections"
            >
              Collections
              <FaChevronDown className="ml-1 text-xs" />
            </Link>
            <Link
              className="text-[16px] font-normal leading-none tracking-normal hover:text-gray-600 transition-colors"
              style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 400 }}
              to="/categories"
            >
              Categories
            </Link>
            <Link
              className="text-[16px] font-normal leading-none tracking-normal hover:text-gray-600 transition-colors"
              style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 400 }}
              to="/hot-picks"
            >
              Hot Picks
            </Link>
            <Link
              className="text-[16px] font-normal leading-none tracking-normal hover:text-gray-600 transition-colors"
              style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 400 }}
              to="/gifts"
            >
              Gifts
            </Link>
            <Link
              className="text-[16px] font-normal leading-none tracking-normal hover:text-gray-600 transition-colors"
              style={{ fontFamily: "Montserrat, sans-serif", fontWeight: 400 }}
              to="/shop-all"
            >
              Shop All
            </Link>
          </nav>

          <div className="flex items-center gap-[6px]">
            <div className="hidden lg:flex items-center gap-[6px] w-[284px] h-[40px]">
              <Link
                to="/login"
                className="flex-1 h-full flex items-center justify-center text-white font-medium rounded shadow hover:opacity-90 transition-opacity"
                style={{ backgroundColor: "#FF8F9D" }}
              >
                Login
              </Link>
              <Link
                to="/register"
                className="flex-1 h-full flex items-center justify-center border-2 font-medium rounded shadow hover:bg-gray-50 transition-colors"
                style={{ borderColor: "#FF8F9D", color: "#FF8F9D" }}
              >
                Register
              </Link>
            </div>

            <div className="lg:hidden flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                <FaHeart size={20} className="text-gray-700" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded transition-colors">
                <FaShoppingBag size={20} className="text-gray-700" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div
            className="h-full transform transition-transform duration-300 ease-in-out"
            style={{
              backgroundColor: "#CA8787",
              width: "90vw", 
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col h-full">
              <div className="flex-1 py-4">
                <div className="border-b border-white border-opacity-30">
                  <button
                    className="w-full flex items-center gap-4 px-6 py-4 text-white hover:bg-black hover:bg-opacity-10 transition-colors text-left"
                    onClick={toggleMobileMenu}
                  >
                    <FaPlus size={16} />
                    <span className="text-base font-medium">Add Account</span>
                  </button>
                </div>

                <div className="border-b border-white border-opacity-30">
                  <Link
                    to="/collections"
                    className="w-full flex items-center gap-4 px-6 py-4 text-white hover:bg-black hover:bg-opacity-10 transition-colors"
                    onClick={toggleMobileMenu}
                  >
                    <HiOutlineArrowNarrowRight size={18} />
                    <span className="text-base font-medium">
                      Gold jewellery
                    </span>
                  </Link>
                </div>

                <div className="border-b border-white border-opacity-30">
                  <Link
                    to="/categories"
                    className="w-full flex items-center gap-4 px-6 py-4 text-white hover:bg-black hover:bg-opacity-10 transition-colors"
                    onClick={toggleMobileMenu}
                  >
                    <HiOutlineArrowNarrowRight size={18} />
                    <span className="text-base font-medium">
                      Silver Jewellery
                    </span>
                  </Link>
                </div>

                <div className="border-b border-white border-opacity-30">
                  <Link
                    to="/hot-picks"
                    className="w-full flex items-center gap-4 px-6 py-4 text-white hover:bg-black hover:bg-opacity-10 transition-colors"
                    onClick={toggleMobileMenu}
                  >
                    <HiOutlineArrowNarrowRight size={18} />
                    <span className="text-base font-medium">
                      Trending Collection
                    </span>
                  </Link>
                </div>

                <div className="border-b border-white border-opacity-30">
                  <Link
                    to="/gifts"
                    className="w-full flex items-center gap-4 px-6 py-4 text-white hover:bg-black hover:bg-opacity-10 transition-colors"
                    onClick={toggleMobileMenu}
                  >
                    <HiOutlineArrowNarrowRight size={18} />
                    <span className="text-base font-medium">Gifts</span>
                  </Link>
                </div>

                <div className="border-b border-white border-opacity-30">
                  <Link
                    to="/shop-all"
                    className="w-full flex items-center gap-4 px-6 py-4 text-white hover:bg-black hover:bg-opacity-10 transition-colors"
                    onClick={toggleMobileMenu}
                  >
                    <HiOutlineArrowNarrowRight size={18} />
                    <span className="text-base font-medium">
                      Shop by Occasion
                    </span>
                  </Link>
                </div>

                <div className="px-4 py-4 mt-4">
                  <Link
                    to="/login"
                    className="w-full flex items-center gap-4 px-4 py-3 bg-white rounded-lg text-gray-700 hover:bg-gray-50 transition-colors shadow-sm"
                    onClick={toggleMobileMenu}
                  >
                    <FaUser size={16} className="text-gray-600" />
                    <span className="text-base font-medium">
                      Login / SignUp
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div
            className="fixed top-0 bottom-0 bg-white cursor-pointer"
            style={{
              left: "90vw", 
              right: "0", 
            }}
            onClick={toggleMobileMenu}
          />
        </div>
      )}

      <div className="w-full bg-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ml-0 lg:ml-[128px]">
            <nav className="flex items-center flex-wrap">
              <Link
                to="/home"
                className="hover:underline transition-colors"
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "100%",
                  color: "#878B94",
                }}
              >
                Home
              </Link>

              <span className="mx-2" style={{ color: "#878B94" }}>
                ›
              </span>

              <Link
                to="/jewellery"
                className="hover:underline transition-colors"
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "100%",
                  color: "#878B94",
                }}
              >
                Jewellery
              </Link>

              <span className="mx-2" style={{ color: "#878B94" }}>
                ›
              </span>

              <Link
                to="/gifts"
                className="hover:underline transition-colors"
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "100%",
                  color: "#878B94",
                }}
              >
                Gifts
              </Link>

              <span className="mx-2" style={{ color: "#878B94" }}>
                ›
              </span>

              <Link
                to="/necklace"
                className="hover:underline transition-colors"
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "100%",
                  color: "#878B94",
                }}
              >
                Necklace
              </Link>

              <span className="mx-2" style={{ color: "#878B94" }}>
                ›
              </span>

              <Link
                to="/chains"
                className="hover:underline transition-colors"
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "100%",
                  color: "#878B94",
                }}
              >
                Chains
              </Link>

              <span className="mx-2" style={{ color: "#878B94" }}>
                ›
              </span>

              <span
                style={{
                  fontFamily: "Montserrat, sans-serif",
                  fontWeight: 400,
                  fontSize: "16px",
                  lineHeight: "100%",
                  color: "#878B94",
                }}
              >
                Shining Diva...
              </span>
            </nav>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
