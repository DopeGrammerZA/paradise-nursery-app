import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge } from 'react-bootstrap';
import { ShoppingCart } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { addItemToCart } from '../features/cart/cartSlice';

const categories = ['All', 'Indoor', 'Outdoor', 'Succulents', 'Flowering', 'Air Purifying'];

const plantData = [
  // Indoor Plants
  { id: 1, name: 'Monstera Deliciosa', price: 45.99, category: 'Indoor', image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Large tropical plant with unique split leaves.' },
  { id: 2, name: 'Snake Plant', price: 24.99, category: 'Indoor', image: 'https://images.unsplash.com/photo-1593693399042-6f6a5c0d08cb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Low maintenance air purifying plant.' },
  { id: 3, name: 'Peace Lily', price: 32.50, category: 'Indoor', image: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Beautiful flowering indoor plant.' },
  { id: 4, name: 'Fiddle Leaf Fig', price: 89.99, category: 'Indoor', image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Trendy statement plant for modern interiors.' },
  { id: 5, name: 'Pothos', price: 18.99, category: 'Indoor', image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Easy-to-grow trailing plant.' },
  { id: 6, name: 'ZZ Plant', price: 34.99, category: 'Indoor', image: 'https://images.unsplash.com/photo-1517191434949-5e90cd67d2b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Drought tolerant and low light loving.' },

  // Outdoor Plants
  { id: 7, name: 'Rose Bush', price: 29.99, category: 'Outdoor', image: 'https://images.unsplash.com/photo-1582794543139-8ac9cad3f7f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Classic flowering bush for gardens.' },
  { id: 8, name: 'Lavender', price: 22.50, category: 'Outdoor', image: 'https://images.unsplash.com/photo-1595514188318-f9d0c66b0316?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Fragrant herb with purple flowers.' },
  { id: 9, name: 'Hydrangea', price: 39.99, category: 'Outdoor', image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Large flowering shrub with colorful blooms.' },
  { id: 10, name: 'Japanese Maple', price: 129.99, category: 'Outdoor', image: 'https://images.unsplash.com/photo-1517191434949-5e90cd67d2b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Ornamental tree with stunning foliage.' },
  { id: 11, name: 'Boxwood', price: 45.00, category: 'Outdoor', image: 'https://images.unsplash.com/photo-1582794543139-8ac9cad3f7f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Evergreen shrub for hedges.' },
  { id: 12, name: 'Geranium', price: 16.99, category: 'Outdoor', image: 'https://images.unsplash.com/photo-1595514188318-f9d0c66b0316?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Colorful flowering plant for containers.' },

  // Succulents
  { id: 13, name: 'Echeveria', price: 12.99, category: 'Succulents', image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Beautiful rosette-shaped succulent.' },
  { id: 14, name: 'Aloe Vera', price: 15.50, category: 'Succulents', image: 'https://images.unsplash.com/photo-1517191434949-5e90cd67d2b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Medicinal plant with healing properties.' },
  { id: 15, name: 'Jade Plant', price: 24.99, category: 'Succulents', image: 'https://images.unsplash.com/photo-1582794543139-8ac9cad3f7f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Symbol of good luck and prosperity.' },
  { id: 16, name: 'Haworthia', price: 18.99, category: 'Succulents', image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Small succulent with striped leaves.' },
  { id: 17, name: 'String of Pearls', price: 22.99, category: 'Succulents', image: 'https://images.unsplash.com/photo-1517191434949-5e90cd67d2b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Trailing succulent with bead-like leaves.' },
  { id: 18, name: 'Burro\'s Tail', price: 27.50, category: 'Succulents', image: 'https://images.unsplash.com/photo-1582794543139-8ac9cad3f7f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Trailing succulent with plump leaves.' },

  // Air Purifying
  { id: 19, name: 'Spider Plant', price: 19.99, category: 'Air Purifying', image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Excellent air purifier, easy to care for.' },
  { id: 20, name: 'Rubber Plant', price: 42.99, category: 'Air Purifying', image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Removes toxins from the air.' },
  { id: 21, name: 'Boston Fern', price: 28.50, category: 'Air Purifying', image: 'https://images.unsplash.com/photo-1517191434949-5e90cd67d2b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Natural humidifier and air purifier.' },
  { id: 22, name: 'Areca Palm', price: 65.99, category: 'Air Purifying', image: 'https://images.unsplash.com/photo-1582794543139-8ac9cad3f7f5?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Removes indoor air toxins.' },
  { id: 23, name: 'Chinese Evergreen', price: 34.99, category: 'Air Purifying', image: 'https://images.unsplash.com/photo-1598880940080-ff9a29891b85?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Low light air purifying plant.' },
  { id: 24, name: 'English Ivy', price: 21.99, category: 'Air Purifying', image: 'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', description: 'Trailing plant that filters air pollutants.' },
];

const ProductList = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [addedItems, setAddedItems] = useState([]);
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const filteredPlants = selectedCategory === 'All' 
    ? plantData 
    : plantData.filter(plant => plant.category === selectedCategory);

  const handleAddToCart = (plant) => {
    dispatch(addItemToCart(plant));
    setAddedItems([...addedItems, plant.id]);
  };

  const isItemInCart = (plantId) => {
    return cartItems.some(item => item.id === plantId);
  };

  return (
    <Container className="py-5">
      <h1 className="text-center mb-4 text-green">🌿 Our Plant Collection</h1>
      <p className="text-center mb-5 lead">Browse our wide selection of healthy, beautiful plants</p>
      
      {/* Category Filter */}
      <div className="mb-5">
        <h5 className="mb-3">Filter by Category:</h5>
        <div className="d-flex flex-wrap gap-2">
          {categories.map(category => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'success' : 'outline-success'}
              onClick={() => setSelectedCategory(category)}
              className="rounded-pill"
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <Row>
        {filteredPlants.map(plant => (
          <Col key={plant.id} lg={4} md={6} className="mb-4">
            <Card className="product-card h-100 shadow-sm">
              <Card.Img 
                variant="top" 
                src={plant.image} 
                className="product-image"
                alt={plant.name}
              />
              <Card.Body className="d-flex flex-column">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <Card.Title className="fw-bold">{plant.name}</Card.Title>
                  <Badge bg="success" className="px-3 py-2">
                    ${plant.price}
                  </Badge>
                </div>
                <Card.Subtitle className="mb-2 text-muted">
                  {plant.category}
                </Card.Subtitle>
                <Card.Text className="flex-grow-1">
                  {plant.description}
                </Card.Text>
                <Button
                  variant={isItemInCart(plant.id) ? 'secondary' : 'success'}
                  className="add-to-cart-btn mt-3"
                  onClick={() => handleAddToCart(plant)}
                  disabled={isItemInCart(plant.id)}
                >
                  <ShoppingCart className="me-2" />
                  {isItemInCart(plant.id) ? 'Added to Cart' : 'Add to Cart'}
                </Button>
              </Card.Body>
              <Card.Footer className="text-center bg-light">
                <small className="text-muted">
                  Free shipping on orders over $50
                </small>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Plant Care Tips */}
      <Row className="mt-5">
        <Col>
          <Card className="bg-light-green border-0">
            <Card.Body>
              <h4 className="text-green">💚 Plant Care Tips</h4>
              <Row>
                <Col md={4}>
                  <h6>Watering</h6>
                  <p>Most houseplants prefer soil to dry slightly between waterings.</p>
                </Col>
                <Col md={4}>
                  <h6>Light</h6>
                  <p>Place plants near windows but avoid direct harsh sunlight.</p>
                </Col>
                <Col md={4}>
                  <h6>Humidity</h6>
                  <p>Group plants together or use a humidifier for tropical varieties.</p>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default ProductList;