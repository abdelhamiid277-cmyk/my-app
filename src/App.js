import React from "react";
import { Card, Container, Button } from "react-bootstrap";
import Name from "./Name";
import Price from "./Price";
import Description from "./Description";
import Image from "./Image";

const firstName = "Abdelhamid"; // Mets ton prénom ici, sinon ""

function App() {
  return (
    <Container className="mt-5">
      {/* Carte du produit */}
      <Card
        style={{
          width: "25rem",
          margin: "auto",
          padding: "20px",
          borderRadius: "20px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
          background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)"
        }}
      >
        <div className="text-center">
          <Image />
        </div>
        <Card.Body className="text-center">
          <Name />
          <Price />
          <Description />
          <Button
            variant="primary"
            style={{ marginTop: "15px", borderRadius: "50px", padding: "10px 20px" }}
          >
            Acheter maintenant
          </Button>
        </Card.Body>
      </Card>

      {/* Message de bienvenue */}
      <div className="text-center mt-4">
        <h4>Hello{firstName ? `, ${firstName}` : ", there !"} </h4>
        {firstName && (
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3jIVWlH-B_YLL3UnQCN2AHr819XZJFTXB-w&s"
            alt={firstName}
            style={{ borderRadius: "50%", marginTop: "10px", border: "3px solid #007bff" }}
          />
        )}
      </div>
    </Container>
  );
}

export default App;