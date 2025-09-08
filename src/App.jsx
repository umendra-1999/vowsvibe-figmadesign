import React from "react";
import Header from "./components/Header";
import Necklacedetails from "./components/Necklacedetails";
import Carousel from "./components/Carousel";
import Similaritems from "./components/Similaritems";
import Toppicks from "./components/Toppicks";
import Footer from "./components/Footer";


const App = () => {
  return (
    <>
      <Header />
      <Carousel />
      <Necklacedetails />
      <Similaritems />
      <Toppicks />
      <Footer />
    </>
  );
};

export default App;
