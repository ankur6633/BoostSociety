
import React from "react";
import './App.css'
import Header from "./Header/Header";
import "slick-carousel/slick/slick.css"; 
import "slick-carousel/slick/slick-theme.css";
import ImageSliderSection from "./Component/ImageSliderSection";


function App() {


  return (
    <div>
      <Header/>
      <ImageSliderSection/>
      
    </div>
  )
}

export default App
