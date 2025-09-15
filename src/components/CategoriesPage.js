import React, { useState } from "react";
import { Card, Row, Col } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

export default function CategoriesPage() {
  // Sample data with image
  const categoriesData = [
    {
      id: 1,
      name: "Mobile",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg", // replace with real image
      subCategories: ["Samsung", "iPhone", "Xiaomi", "Oppo"],
    },
    {
      id: 2,
      name: "Laptops",
      image:
        "https://upload.wikimedia.org/wikipedia/commons/4/48/Dell_Logo.svg",
      subCategories: ["Dell", "HP", "Lenovo", "MacBook"],
    },
    {
      id: 3,
      name: "Clothes",
      image:
        "https://via.placeholder.com/300x200.png?text=Clothes",
      subCategories: ["Men", "Women", "Kids"],
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState(null);

  return (
    <div className="container mt-4">
      <h2 className="mb-4 text-center">Categories</h2>

      {/* Master: Category Cards */}
      <Row className="mb-4">
        {categoriesData.map((cat) => (
          <Col md={4} key={cat.id} className="mb-3">
            <Card
              className="h-100 shadow-sm"
              onClick={() => setSelectedCategory(cat)}
              style={{ cursor: "pointer" }}
            >
              <Card.Img variant="top" src={cat.image} />
              <Card.Footer className="text-center fw-bold">
                {cat.name}
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>

      {/* Detail: Subcategories */}
      {selectedCategory && (
        <div>
          <h3 className="mb-3 text-center">
            {selectedCategory.name} - Subcategories
          </h3>
          <Row>
            {selectedCategory.subCategories.map((sub, index) => (
              <Col md={3} key={index} className="mb-3">
                <Card className="shadow-sm">
                  <Card.Body className="text-center">
                    <Card.Title>{sub}</Card.Title>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </div>
      )}
    </div>
  );
};


