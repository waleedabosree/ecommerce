

import React, { useState } from "react";
import { Modal, Button, Card, Row, Col, Container } from "react-bootstrap";
import "bootstrap/dist/css/bootstrap.min.css";

const brands = [
  { id: 1, name: "Canon", logo: "https://upload.wikimedia.org/wikipedia/commons/3/3f/Canon_logo_vector.png", desc: "canon" },
  { id: 2, name: "Dell", logo: "https://upload.wikimedia.org/wikipedia/commons/4/48/Dell_Logo.svg", desc: "dell" },
  { id: 3, name: "Sony", logo: "https://upload.wikimedia.org/wikipedia/commons/2/20/Sony_wordmark.svg", desc: "sony" },
  { id: 4, name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg", desc: "apple" },
  { id: 5, name: "Huawei", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Huawei_Standard_logo.svg", desc: "huawei" },
];

export default function BrandsPage() {
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [show, setShow] = useState(false);

  const handleShow = (brand) => {
    setSelectedBrand(brand);
    setShow(true);
  };

  const handleClose = () => {
    setShow(false);
    setSelectedBrand(null);
  };

  return (
    <Container className="my-4">
      <h2 className="text-center mb-4">Brands</h2>
      <Row xs={1} md={3} lg={4} className="g-4">
        {brands.map((brand) => (
          <Col key={brand.id}>
            <Card className="h-100 text-center shadow-sm" onClick={() => handleShow(brand)} style={{ cursor: "pointer" }}>
              <Card.Body>
                <img
                  src={brand.logo}
                  alt={brand.name}
                  style={{ width: "120px", height: "80px", objectFit: "contain" }}
                />
                <Card.Title className="mt-2">{brand.name}</Card.Title>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>


      <Modal show={show} onHide={handleClose} centered>
        {selectedBrand && (
          <>
            <Modal.Header closeButton>
              <Modal.Title className="text-success">{selectedBrand.name}</Modal.Title>
            </Modal.Header>
            <Modal.Body className="text-center">
              <p>{selectedBrand.desc}</p>
              <img
                src={selectedBrand.logo}
                alt={selectedBrand.name}
                style={{ width: "200px", height: "120px", objectFit: "contain" }}
              />
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleClose}>
                Close
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </Container>
  );
}

