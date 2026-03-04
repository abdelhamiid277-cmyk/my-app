import React from "react";
import product from "./product";

function Image() {
  return (
    <img
      src={product.image}
      alt={product.name}
      style={{
        width: "200px",
        borderRadius: "15px",
        transition: "transform 0.3s ease"
      }}
      className="product-image"
    />
  );
}

export default Image;