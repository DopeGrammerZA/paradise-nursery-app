import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Container } from 'react-bootstrap';
// Import icons correctly
// import EcoIcon from '@mui/icons-material/Eco';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import HeadsetMicIcon from '@mui/icons-material/HeadsetMic';
import ShieldIcon from '@mui/icons-material/Shield';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page">
      <Container>
        <div className="landing-content fade-in">
          <h1 className="display-3 fw-bold mb-4">🌿 Paradise Nursery</h1>
          <p className="lead mb-4" style={{ fontSize: '1.5rem' }}>
            Bring Nature Home With Our Premium Collection of Houseplants
          </p>
          <p className="mb-5" style={{ fontSize: '1.2rem' }}>
            Discover exotic plants, rare succulents, and air-purifying greens 
            to transform your living space into a peaceful oasis.
          </p>
          
          <Button 
            variant="success" 
            size="lg" 
            className="get-started-btn"
            onClick={() => navigate('/plants')}
          >
            Get Started
          </Button>

          {/* Features Section */}
          <div className="row mt-5 pt-5">
            <div className="col-md-3 col-6 text-center mb-4">
              {/* <EcoIcon style={{ fontSize: '40px', color: '#4caf50' }} /> */}
              <p className="mt-2">Premium Quality</p>
            </div>
            <div className="col-md-3 col-6 text-center mb-4">
              <LocalShippingIcon style={{ fontSize: '40px', color: '#4caf50' }} />
              <p className="mt-2">Free Shipping</p>
            </div>
            <div className="col-md-3 col-6 text-center mb-4">
              <HeadsetMicIcon style={{ fontSize: '40px', color: '#4caf50' }} />
              <p className="mt-2">Expert Support</p>
            </div>
            <div className="col-md-3 col-6 text-center mb-4">
              <ShieldIcon style={{ fontSize: '40px', color: '#4caf50' }} />
              <p className="mt-2">30-Day Guarantee</p>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Home;