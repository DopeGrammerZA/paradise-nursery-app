import React from 'react';
import { Navbar, Nav, Container, Badge } from 'react-bootstrap';
import { LinkContainer } from 'react-router-bootstrap';
import { ShoppingCart, Home, LocalFlorist, Info } from '@mui/icons-material';
import { useSelector } from 'react-redux';

const CustomNavbar = () => {
  const totalQuantity = useSelector(state => state.cart.totalQuantity);

  return (
    <Navbar bg="light" expand="lg" sticky="top" className="shadow-sm">
      <Container>
        <LinkContainer to="/">
          <Navbar.Brand className="fw-bold">
            <LocalFlorist className="me-2" style={{ color: '#2e7d32' }} />
            Paradise Nursery
          </Navbar.Brand>
        </LinkContainer>
        
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <LinkContainer to="/">
              <Nav.Link>
                <Home className="me-1" />
                Home
              </Nav.Link>
            </LinkContainer>
            
            <LinkContainer to="/plants">
              <Nav.Link>
                <LocalFlorist className="me-1" />
                Plants
              </Nav.Link>
            </LinkContainer>
            
            <LinkContainer to="/about">
              <Nav.Link>
                <Info className="me-1" />
                About Us
              </Nav.Link>
            </LinkContainer>
          </Nav>
          
          <Nav>
            <LinkContainer to="/cart">
              <Nav.Link className="cart-icon position-relative">
                <ShoppingCart />
                {totalQuantity > 0 && (
                  <Badge bg="danger" className="cart-badge">
                    {totalQuantity}
                  </Badge>
                )}
              </Nav.Link>
            </LinkContainer>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default CustomNavbar;