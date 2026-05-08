import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';

import Home from './pages/Home.jsx';
import Navbar from './components/Navbar';
import About from './components/About';
import Privacy from './pages/Privacy';
import Footer from './components/Footer';
import Contact from './components/Contact';
import Faq from './components/Faq';
import SignUp from './pages/SignUp';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard';
import ApplyLoan from './components/ApplyLoan';

function App() {
  return (
    <Router>
      <Navbar />
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/applyloan" element={<ApplyLoan />} />
          
        </Routes>


        <Footer />
      </div>
    </Router>
  );
}

export default App;