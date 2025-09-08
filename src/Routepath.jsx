import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import App from './App'
import Header from './components/Header'
import Necklacedetails from './components/Necklacedetails'
import Carousel from './components/Carousel'
import Similaritems from './components/Similaritems'
import Footer from './components/Footer'



const Routepath = () => {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route path="/" element={<App/>}></Route>
        <Route path="/header" element={<Header/>}></Route>
        <Route path="/necklacedetails" element={<Necklacedetails/>}></Route>
        <Route path="/carousel" element={<Carousel/>}></Route>
        <Route path="/similaritems" element={<Similaritems/>}></Route>
        <Route path="/footer" element={<Footer/>}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default Routepath
