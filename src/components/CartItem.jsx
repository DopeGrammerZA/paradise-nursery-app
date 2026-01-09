import React from 'react';
import { Container, Row, Col, Card, Button, Table, Alert } from 'react-bootstrap';
import { Add, Remove, Delete, ShoppingBag, ArrowBack } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  deleteItemFromCart, 
  increaseItemQuantity, 
  decreaseItemQuantity,
  clearCart 
} from '../features/cart/cartSlice';

const CartItem = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, totalQuantity, totalAmount } = useSelector(state => state.cart);

  const handleIncrease = (id) => {
    dispatch(increaseItemQuantity(id));
  };

  const handleDecrease = (id) => {
    dispatch(decreaseItemQuantity(id));
  };

  const handleDelete = (id) => {
    dispatch(deleteItemFromCart(id));
  };

  const handleCheckout = () => {
    alert('Coming Soon! Our checkout system is under construction.');
  };

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to clear your cart?')) {
      dispatch(clearCart());
    }
  };

  if (items.length === 0) {
    return (
      <Container className="py-5">
        <Card className="text-center border-0 shadow-lg rounded-lg">
          <Card.Body className="py-5">
            <ShoppingBag style={{ fontSize: '80px', color: '#ccc', marginBottom: '20px' }} />
            <h3>Your Cart is Empty</h3>
            <p className="text-muted mb-4">
              Looks like you haven't added any plants to your cart yet.
            </p>
            <Button 
              variant="success" 
              size="lg"
              onClick={() => navigate('/plants')}
            >
              <ArrowBack className="me-2" />
              Continue Shopping
            </Button>
          </Card.Body>
        </Card>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      <h1 className="text-center mb-4 text-green">🛒 Your Shopping Cart</h1>
      
      <Row>
        <Col lg={8}>
          <Card className="cart-container mb-4">
            <Card.Body>
              <Table responsive hover>
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Price</th>
                    <th>Quantity</th>
                    <th>Total</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item.id} className="cart-item">
                      <td>
                        <div className="d-flex align-items-center">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="cart-item-image me-3"
                          />
                          <div>
                            <h6 className="mb-1">{item.name}</h6>
                            <small className="text-muted">{item.category}</small>
                          </div>
                        </div>
                      </td>
                      <td>
                        <span className="product-price">${item.price.toFixed(2)}</span>
                      </td>
                      <td>
                        <div className="quantity-control">
                          <button 
                            className="quantity-btn"
                            onClick={() => handleDecrease(item.id)}
                            disabled={item.quantity <= 1}
                          >
                            <Remove style={{ fontSize: '16px' }} />
                          </button>
                          <span className="mx-3 fw-bold">{item.quantity}</span>
                          <button 
                            className="quantity-btn"
                            onClick={() => handleIncrease(item.id)}
                          >
                            <Add style={{ fontSize: '16px' }} />
                          </button>
                        </div>
                      </td>
                      <td>
                        <span className="fw-bold text-green">
                          ${item.totalPrice.toFixed(2)}
                        </span>
                      </td>
                      <td>
                        <button 
                          className="delete-btn"
                          onClick={() => handleDelete(item.id)}
                        >
                          <Delete style={{ fontSize: '18px' }} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>
              
              <div className="text-end mt-3">
                <Button 
                  variant="outline-danger" 
                  size="sm"
                  onClick={handleClearCart}
                >
                  Clear Cart
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={4}>
          <Card className="cart-container sticky-top">
            <Card.Body>
              <h4 className="mb-4">Order Summary</h4>
              
              <div className="d-flex justify-content-between mb-3">
                <span>Items ({totalQuantity})</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              
              <div className="d-flex justify-content-between mb-3">
                <span>Shipping</span>
                <span className="text-success">FREE</span>
              </div>
              
              <div className="d-flex justify-content-between mb-3">
                <span>Tax</span>
                <span>${(totalAmount * 0.08).toFixed(2)}</span>
              </div>
              
              <hr />
              
              <div className="d-flex justify-content-between mb-4">
                <h5>Total</h5>
                <h4 className="text-green">
                  ${(totalAmount + (totalAmount * 0.08)).toFixed(2)}
                </h4>
              </div>

              <Alert variant="info" className="mb-4">
                <strong>Free Shipping!</strong> Get free shipping on orders over $50.
                {totalAmount < 50 && (
                  <div className="mt-2">
                    Add ${(50 - totalAmount).toFixed(2)} more to qualify for free shipping!
                  </div>
                )}
              </Alert>

              <div className="d-grid gap-3">
                <Button 
                  variant="warning" 
                  size="lg"
                  className="checkout-btn"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                </Button>
                
                <Button 
                  variant="primary" 
                  size="lg"
                  className="continue-shopping-btn"
                  onClick={() => navigate('/plants')}
                >
                  <ArrowBack className="me-2" />
                  Continue Shopping
                </Button>
              </div>

              <div className="mt-4">
                <h6>Accepted Payment Methods</h6>
                <div className="d-flex gap-2 mt-2">
                  <span className="badge bg-secondary">Visa</span>
                  <span className="badge bg-secondary">MasterCard</span>
                  <span className="badge bg-secondary">PayPal</span>
                  <span className="badge bg-secondary">Apple Pay</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Customer Assurance */}
      <Row className="mt-4">
        <Col md={4}>
          <Card className="text-center border-0 h-100">
            <Card.Body>
              <h6>🛡️ 30-Day Guarantee</h6>
              <p className="small">Love your plants or get a full refund within 30 days.</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center border-0 h-100">
            <Card.Body>
              <h6>🚚 Free Shipping</h6>
              <p className="small">Free shipping on orders over $50.</p>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center border-0 h-100">
            <Card.Body>
              <h6>📞 Expert Support</h6>
              <p className="small">Our plant experts are here to help you succeed.</p>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CartItem;