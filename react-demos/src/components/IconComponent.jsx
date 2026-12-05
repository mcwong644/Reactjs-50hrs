import React from "react";
import { FaBeer } from "react-icons/fa";

const IconComponent = () => {
  return (
    <div>
      <FaBeer />
      <FaBeer size={30} color="orange" />
      <FaBeer size={30} color="gold" alignmentBaseline="center" />
    </div>
  );
};

export default IconComponent;
