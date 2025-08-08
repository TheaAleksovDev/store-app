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

export const ProductCard = ({ product }: { product: Product }) => {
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
      <CardActions sx={{ justifyContent: "center", pb: 2, pt: 0 }}>
        <Button
          size="small"
          disabled={!product.inStock}
          variant="contained"
          sx={{ textTransform: "none", fontWeight: "600", px: 3 }}
        >
          Add to cart
        </Button>
      </CardActions>
    </Card>
  );
};
