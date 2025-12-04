import React from 'react';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import ProductDetails from './components/ProductDetails';
import ProductTabs from './components/ProductTabs';

const App = () => {
  return (
    <div >
      <Navbar/>
      <BottomNav/>
      <ProductDetails/>
      <ProductTabs/>
    </div>
  );
};

export default App;