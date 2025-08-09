import React from "react";
import "./App.css";
import { Route, BrowserRouter, Routes } from "react-router-dom";
import { Home } from "./components/home/Home";
import { AppBar, Badge, Button, Toolbar } from "@mui/material";
import { Link } from "react-router-dom";
import { Cart } from "./components/cart/Cart";
import { useAppSelector } from "./redux/hooks";
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined";
import { Admin } from "./components/admin/Admin";

function App() {
  const productsInCart = useAppSelector((state) => state.cart);
  return (
    <BrowserRouter>
      <AppBar position="static" sx={{ mb: 2 }}>
        <Toolbar>
          <Button color="inherit" component={Link} to="/">
            Home
          </Button>
          <Button
            color="inherit"
            component={Link}
            to="/my-cart"
            endIcon={
              <Badge
                badgeContent={productsInCart.length}
                color="secondary"
                invisible={productsInCart.length === 0}
              >
                <ShoppingCartOutlined />
              </Badge>
            }
          >
            My Cart
          </Button>
        </Toolbar>
      </AppBar>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/my-cart" element={<Cart />} />
        <Route path="/admin" element={<Admin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
