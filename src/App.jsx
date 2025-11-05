import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Solutions from './Solutions';
import Services from './Services';
import About from './About';
import Contact from './Contact';
import Footer from './components/Footer'

const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Solutions />
      <Services />
      <About />
      <Contact />
      <Footer />
    </>
  );
};

export default App;