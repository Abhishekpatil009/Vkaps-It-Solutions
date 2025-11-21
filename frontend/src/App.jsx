import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProductList from "./components/pages/User/Products";
import ProductDetails from "./components/pages/User/ProductDetails";
import AdminProducts from "../src/components/pages/Admin/AdminProducts";
import CreateProduct from "../src/components/pages/Admin/CreateProduct";
import EditProduct from "../src/components/pages/Admin/EditProduct";
import Login from '../src/components/pages/Auth/Login'
import Register from '../src/components/pages/Auth/Register'
import Navbar from './components/pages/Nav/Navbar';

function App() {
  return (
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/admin/products" element={<AdminProducts />} />
        <Route path="/admin/products/create" element={<CreateProduct />} />
        <Route path="/admin/products/edit/:id" element={<EditProduct />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
