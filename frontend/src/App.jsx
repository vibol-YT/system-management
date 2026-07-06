import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";

import ProductList from "./pages/Product/ProductList";

import ProductCreate from "./pages/Product/ProductCreate";
import ProductEdit from "./pages/Product/ProductEdit";

import CategoryList from "./pages/Category/CategoryList";
import CategoryCreate from "./pages/Category/CategoryCreate";

import SupplierList from "./pages/Supplier/SupplierList";
import SupplierCreate from "./pages/Supplier/SupplierCreate";
import AllProductsReview from "./pages/Product/AllProductsReview";
import CategoryEdit from "./pages/Category/CategoryEdit";
import SupplierEdit from "./pages/Supplier/SupplierEdit";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<MainLayout />}>

          {/* Dashboard */}
          <Route path="/" element={<Dashboard />} />

          {/* PRODUCTS */}
          <Route path="/products/all" element={<AllProductsReview />} />
          <Route path="/products" element={<ProductList />} />
          <Route path="/products/create" element={<ProductCreate />} />
          <Route path="/products/edit/:id" element={<ProductEdit />} />

          {/* CATEGORIES */}
          <Route path="/categories" element={<CategoryList />} />
          <Route path="/categories/create" element={<CategoryCreate />} />
          <Route path="/categories/edit/:id" element={<CategoryEdit />} />

          {/* SUPPLIERS */}
          <Route path="/suppliers" element={<SupplierList />} />
          <Route path="/suppliers/create" element={<SupplierCreate />} />
          <Route path="/suppliers/edit/:id" element={<SupplierEdit />} />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}