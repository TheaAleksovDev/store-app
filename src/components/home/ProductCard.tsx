import { Product } from "../../utils/data";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Rating,
  CardActions,
  Button,
  CardHeader,
} from "@mui/material";
import { addToCart, removeFromCart } from "../../redux/cartSlice";
import { useAppDispatch } from "../../redux/hooks";
import { removeProduct } from "../../redux/productSlice";

export const ProductCard = ({
  product,
  type,
}: {
  product: Product;
  type?: "add" | "remove";
}) => {
  const dispatch = useAppDispatch();

  const handleAction = () => {
    if (type === "add") {
      dispatch(addToCart(product));
    }
    if (type === "remove") {
      dispatch(removeFromCart(product.id));
    }
  };

  const handleRemoveProduct = () => {
    dispatch(removeProduct(product.id));
  };
  return (
    <Card
      sx={{
        maxWidth: 280,
        m: 1,
        borderRadius: 2,
        boxShadow: "0 1px 6px rgba(0,0,0,0.12)",
        transition: "transform 0.15s ease-in-out",
        "&:hover": {
          transform: "scale(1.03)",
          boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
        },
      }}
      elevation={3}
    >
      {!type && (
        <Button
          size="small"
          variant="contained"
          sx={{
            textTransform: "none",
            justifyContent: "center",
          }}
          onClick={handleRemoveProduct}
        >
          x
        </Button>
      )}
      <CardHeader
        title={
          <Typography variant="subtitle1" noWrap sx={{ fontWeight: "600" }}>
            {product.name}
          </Typography>
        }
        subheader={
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ textTransform: "capitalize" }}
            noWrap
          >
            {product.brand} — {product.category}
          </Typography>
        }
        sx={{ pb: 0 }}
      />
      <CardContent sx={{ pt: 1, pb: 1 }}>
        <Typography
          variant="h6"
          color="text.primary"
          sx={{ fontWeight: "700", mb: 0.5 }}
        >
          ${product.price.toFixed(2)}
        </Typography>
        <Typography
          variant="body2"
          color={product.inStock ? "success.main" : "error.main"}
          sx={{ fontWeight: "bold", mb: 1 }}
        >
          {product.inStock ? "In Stock" : "Out of Stock"}
        </Typography>
        {product.rating !== undefined && (
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <Rating
              value={product.rating}
              precision={0.1}
              readOnly
              size="small"
              sx={{ mr: 0.5 }}
            />
            <Typography variant="body2" color="text.secondary">
              {product.rating.toFixed(1)}
            </Typography>
          </Box>
        )}
      </CardContent>
      {type && (
        <CardActions sx={{ justifyContent: "center", pb: 2, pt: 0 }}>
          <Button
            size="small"
            variant="outlined"
            disabled={!product.inStock && type === "add"}
            sx={{
              textTransform: "none",
              fontWeight: "600",
              px: 3,
              justifyContent: "start",
            }}
            onClick={handleAction}
          >
            {type === "add" ? "Add to cart" : "Remove"}
          </Button>
        </CardActions>
      )}
    </Card>
  );
};
