import React from "react";

const StyledCard = () => {
  return (
    <div
      style={{
        backgroundColor: "lightblue",
        padding: "20px",
        border: "10px",
        borderRadius: "10px",
        color: "darkblue",
      }}
    >
      StyledCard
      <h4 style={{ textDecoration: "underline", padding: "0px" }}>
        Description
      </h4>
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Provident
        culpa vel maxime enim expedita unde voluptates id inventore possimus cum
        nam dignissimos consectetur ipsa ab porro numquam cumque, officiis
        corporis.
      </p>
    </div>
  );
};

export default StyledCard;
