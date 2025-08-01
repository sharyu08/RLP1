import React from 'react';
import Navbar from './components/Navbar';
import Herosection from './components/Herosection';
import Menu from './components/Menu';
import Reservation from './components/Reservation';
import Review from './components/Review';
import Map from './components/Map';
import Footer from './components/Footer';

const App = () => {
  return (
    <>
      <Navbar />
      <Herosection />
      <Menu />
      <Reservation />
      <Review />
      <Map /> 
      <Footer/>
    </>
  );
};

export default App;
