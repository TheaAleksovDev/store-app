import React from "react";
import "./App.css";
import { Route, BrowserRouter, Routes } from "react-router-dom";
import { Home } from "./components/home/Home";
import { AppBar, Button, Toolbar } from "@mui/material";
import { Link } from "react-router-dom";
import { Cart } from "./components/cart/Cart";

function App() {
  return (
    <BrowserRouter>
      <AppBar position="static" sx={{ mb: 2 }}>
        <Toolbar>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          <Button color="inherit" component={Link} to="/my-cart">
            My Cart
          </Button>
        </Toolbar>
      </AppBar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/my-cart" element={<Cart />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
