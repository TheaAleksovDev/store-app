import { AddBoxOutlined, InputRounded } from "@mui/icons-material";
import { Box, Button, FormControl, TextField } from "@mui/material";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import { ProductCard } from "../home/ProductCard";
import { useRef } from "react";
import { addProduct } from "../../redux/productSlice";

export const Admin = () => {
  const dispatch = useAppDispatch();
  const idRef = useRef<HTMLInputElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const categoryRef = useRef<HTMLInputElement>(null);
  const brandRef = useRef<HTMLInputElement>(null);
  const priceRef = useRef<HTMLInputElement>(null);

  const products = useAppSelector((state) => state.products);
  const displayProducts = products.map((product) => {
    return <ProductCard product={product} />;
  });

  const addNewProduct = () => {
    dispatch(
      addProduct({
        id: idRef.current?.value || "",
        name: nameRef.current?.value || "",
        category:
          (categoryRef.current?.value as
            | "monitor"
            | "keyboard"
            | "headphones"
            | "mouse"
            | "webcam"
            | "speaker") || "",
        brand: brandRef.current?.value || "",
        price: parseFloat(priceRef.current?.value || "0"),
        inStock: true,
        rating: 0,
      })
    );

    [idRef, nameRef, categoryRef, brandRef, priceRef].forEach(
      (ref) => (ref.current!.value = "")
    );
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          //   flexDirection: "column",
          flexWrap: "wrap",
          gap: 3,
          marginTop: 10,
          marginBottom: 10,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <TextField label="Id of product" variant="filled" inputRef={idRef} />
        <TextField label="Name" variant="filled" inputRef={nameRef} />
        <TextField label="Category" variant="filled" inputRef={categoryRef} />
        <TextField label="Brand" variant="filled" inputRef={brandRef} />
        <TextField label="Price" variant="filled" inputRef={priceRef} />
        <Button size="small" variant="contained" onClick={addNewProduct}>
          Add Product
        </Button>
      </Box>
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
    </>
  );
};
