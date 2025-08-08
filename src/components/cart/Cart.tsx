import React from "react";
import { Box } from "@mui/material";
import { products } from "../../utils/data";
import { ProductCard } from "../home/ProductCard";

export const Cart = () => {
  const displayProducts = products.map((product) => {
    return <ProductCard product={product} />;
  });
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 3,
        marginTop: 2,
        justifyContent: "center",
      }}
    >
      {products.length && displayProducts}
    </Box>
  );
};
