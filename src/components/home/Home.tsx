import React from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Rating,
  CardActions,
  Button,
} from "@mui/material";
import { products } from "../../utils/data";
import { ProductCard } from "./ProductCard";

export const Home = () => {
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
