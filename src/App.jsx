import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { Container } from 'react-bootstrap';
import { store } from './app/store';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Plants from './pages/Plants';
import Cart from './pages/Cart';
import AboutUs from './components/AboutUs';
import './App.css';

function App() {
  return (
    <Provider store={store}>
      <Router>
        <div className="App">
          <Navbar />
          <Container fluid className="p-0">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/plants" element={<Plants />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/about" element={<AboutUs />} />
            </Routes>
          </Container>
        </div>
      </Router>
    </Provider>
  );
}

export default App;