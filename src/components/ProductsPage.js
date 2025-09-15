import React, { useState } from "react";
import { Card, Row, Col, Button, Form } from "react-bootstrap";

export default function ProductsPage({setCartCount}) {
  // Mock products data
  const productsData = [
    {
      id: 1,
      name: "Samsung Galaxy S23",
      price: 899,
      image:
        "https://images.samsung.com/is/image/samsung/p6pim/levant/2302/gallery/levant-galaxy-s23-s911-sm-s911bzkdmea-534768174?$650_519_PNG$",
    },
    {
      id: 2,
      name: "Apple iPhone 14",
      price: 999,
      image:
        "https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-14-pro-max-silver-select?wid=940&hei=1112&fmt=png-alpha&.v=1660753619946",
    },
    {
      id: 3,
      name: "Dell XPS 13",
      price: 1200,
      image:
        "https://i.dell.com/sites/csimages/Video_Imagery/all/xps-13-9310-laptop-hero.png",
    },
    {
      id: 4,
      name: "Sony Headphones",
      price: 199,
      image:
        "https://m.media-amazon.com/images/I/61rW8s3J7eL._AC_SX425_.jpg",
    },
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [cart, setCart] = useState([]);

  // Filter products based on search term
  const filteredProducts = productsData.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle Add to Cart
  const handleAddToCart = (product) => {
    setCart([...cart, product]);    
    setCartCount((prevCount) => prevCount + 1);
    alert(`${product.name} added to cart!`);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Products</h2>

      {/* Search Bar */}
      <Form className="mb-4">
        <Form.Control
          type="text"
          placeholder="Search for a product..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Form>

      {/* Products List */}
      <Row>
        {filteredProducts.map((product) => (
          <Col md={3} key={product.id} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Img
                variant="top"
                src={product.image}
                style={{ height: "200px", objectFit: "contain" }}
              />
              <Card.Body className="d-flex flex-column justify-content-between">
                <Card.Title className="text-center">
                  {product.name}
                </Card.Title>
                <Card.Text className="text-center fw-bold">
                  ${product.price}
                </Card.Text>
                <Button
                  variant="success"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Cart Info */}
      <div className="mt-4">
        <h5>Shopping Cart: {cart.length} items</h5>
      </div>
    </div>
  );
};



