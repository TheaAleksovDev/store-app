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
import { ProductCard } from "./ProductCard";
import { useAppSelector } from "../../redux/hooks";

export const Home = () => {
  const products = useAppSelector((state) => state.products);
  const displayProducts = products.map((product) => {
    return <ProductCard product={product} type="add" />;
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
