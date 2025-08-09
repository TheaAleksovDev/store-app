import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Product, products } from "../utils/data";

const productSlice = createSlice({
  name: "products",
  initialState: products,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      state.push(action.payload);
    },
    removeProduct: (state, action: PayloadAction<string>) => {
      return state.filter((product) => product.id !== action.payload);
    },
  },
});

export const { addProduct, removeProduct } = productSlice.actions;

export default productSlice.reducer;
