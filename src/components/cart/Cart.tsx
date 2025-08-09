import { Box } from "@mui/material";
import { ProductCard } from "../home/ProductCard";
import { useAppSelector } from "../../redux/hooks";

export const Cart = () => {
  const productsInCart = useAppSelector((state) => state.cart);
  const displayProducts = productsInCart.map((product) => {
    return <ProductCard product={product} type="remove" />;
  });
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 3,
        marginTop: 2,
        justifyContent: "start",
      }}
    >
      {productsInCart.length && displayProducts}
    </Box>
  );
};
