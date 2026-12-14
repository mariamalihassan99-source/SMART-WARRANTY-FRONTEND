
import { Route, Routes } from "react-router";
import CreateReceipt from "./pages/receipts/CreateReceipt";

import EditProduct from "./pages/products/EditProduct";
import EditWarranty from "./pages/warranty/EditWarranty";
import CreateWarranty from "./pages/warranty/CreateWarranty";
import AllWarranties from "./pages/warranty/AllWarranties";
import AllReceipts from "./pages/receipts/Allreceipts";

import Navbar from "./components/Navbar";
import AllProducts from "./pages/products/AllProducts";
import SignupPage from "./pages/auth/SignupPage";
import Homepage from "./pages/Homepage";
import SignInPage from "./pages/auth/SigninPage";
import Dashboard from "./pages/Dashboard";
import CreateProduct from "./pages/products/createProduct";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <div>
      <Navbar />

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/sign-in" element={<SignInPage />} />

        <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

        <Route path="/products" element={<ProtectedRoute><CreateProduct /></ProtectedRoute>} />
        <Route path="/products/all" element={<ProtectedRoute><AllProducts /></ProtectedRoute>} />
        <Route path="/products/edit/:id" element={<ProtectedRoute><EditProduct /></ProtectedRoute>} />

        <Route path="/warranties" element={<ProtectedRoute><CreateWarranty /></ProtectedRoute>} />
        <Route path="/warranties/all" element={<ProtectedRoute><AllWarranties /></ProtectedRoute>} />
        <Route path="/warranties/edit/:id" element={<ProtectedRoute><EditWarranty /></ProtectedRoute>} />

        <Route path="/receipts/create" element={<ProtectedRoute><CreateReceipt /></ProtectedRoute>} />
        <Route path="/receipts/all" element={<ProtectedRoute><AllReceipts /></ProtectedRoute>} />
      </Routes>
    </div>
  );
}

export default App;
