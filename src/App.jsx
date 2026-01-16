import React from 'react';
import Header from './sections/Header';
import Hero from './sections/Hero';
import Services from './sections/Services';
import Doctors from './sections/Doctors';
import Prices from './sections/Prices';
import Reviews from './sections/Reviews';
import Contacts from './sections/Contacts';
import Footer from './sections/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-primary/20 selection:text-primary-dark">
      <Header />

      <main>
        <Hero />
        <Services />
        <Doctors />
        <Prices />
        <Reviews />
        <Contacts />
      </main>

      <Footer />
    </div>
  );
}

export default App;
