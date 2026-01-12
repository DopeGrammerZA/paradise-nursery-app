import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
// Import icons correctly
// import EcoIcon from '@mui/icons-material/Eco';
import LocalFloristIcon from '@mui/icons-material/LocalFlorist';
import SpaIcon from '@mui/icons-material/Spa';
import NatureIcon from '@mui/icons-material/Nature';
import '../styles/AboutUs.css';

const AboutUs = () => {
  return (
    <Container className="about-us-container my-5">
      <h1 className="text-center mb-5">🌿 About Paradise Nursery</h1>
      
      <Row className="mb-5">
        <Col md={6}>
          <div className="about-image">
            <LocalFloristIcon style={{ fontSize: '150px', color: '#2e7d32' }} />
          </div>
        </Col>
        <Col md={6}>
          <h2>Our Story</h2>
          <p className="lead">
            Founded in 2015, Paradise Nursery began as a small family-owned plant shop with a passion for bringing nature indoors. What started as a humble backyard nursery has blossomed into one of the most trusted online destinations for plant lovers across the country.
          </p>
          <p>
            Our mission is simple: to help everyone create their own little paradise at home with beautiful, healthy plants that purify the air and uplift the spirit.
          </p>
        </Col>
      </Row>

      <Row className="mb-5">
        <Col>
          <h2 className="text-center mb-4">Why Choose Us?</h2>
          <Row>
            <Col md={3} className="text-center">
              <Card className="feature-card">
                <Card.Body>
                  <EcoIcon style={{ fontSize: '50px', color: '#4caf50' }} />
                  <h5>Quality Plants</h5>
                  <p>Each plant is carefully selected and nurtured before shipping</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="text-center">
              <Card className="feature-card">
                <Card.Body>
                  <SpaIcon style={{ fontSize: '50px', color: '#4caf50' }} />
                  <h5>Expert Advice</h5>
                  <p>Get plant care tips from our horticulture specialists</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="text-center">
              <Card className="feature-card">
                <Card.Body>
                  <NatureIcon style={{ fontSize: '50px', color: '#4caf50' }} />
                  <h5>Sustainable</h5>
                  <p>Eco-friendly packaging and sustainable growing practices</p>
                </Card.Body>
              </Card>
            </Col>
            <Col md={3} className="text-center">
              <Card className="feature-card">
                <Card.Body>
                  <LocalFloristIcon style={{ fontSize: '50px', color: '#4caf50' }} />
                  <h5>Wide Variety</h5>
                  <p>Over 500+ plant varieties from around the world</p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>

      <Row>
        <Col>
          <h2>Our Values</h2>
          <ul className="values-list">
            <li><strong>Sustainability:</strong> We partner with eco-conscious growers who prioritize environmental responsibility.</li>
            <li><strong>Education:</strong> We believe in empowering our customers with knowledge about plant care.</li>
            <li><strong>Community:</strong> We support local gardening clubs and plant swap events.</li>
            <li><strong>Quality:</strong> Every plant undergoes thorough inspection before shipping.</li>
          </ul>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col>
          <Card className="contact-card">
            <Card.Body>
              <h3>Contact Us</h3>
              <p><strong>Address:</strong> 123 Green Street, Plantville, CA 90210</p>
              <p><strong>Email:</strong> info@paradisenursery.com</p>
              <p><strong>Phone:</strong> (555) 123-4567</p>
              <p><strong>Hours:</strong> Mon-Fri: 9am-6pm, Sat-Sun: 10am-4pm</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default AboutUs;