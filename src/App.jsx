

import { Routes, Route } from "react-router";
import "./App.css";
// Components
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

// Main Pages
import Homepage from "./pages/Homepage";
import Dashboard from "./pages/Dashboard";

// Authentication
import SignupPage from "./pages/auth/SignupPage";
import SignInPage from "./pages/auth/SigninPage";

// Products
import CreateProduct from "./pages/products/createProduct";
import AllProducts from "./pages/products/AllProducts";
import EditProduct from "./pages/products/EditProduct";

// Warranties
import CreateWarranty from "./pages/warranty/CreateWarranty";
import AllWarranties from "./pages/warranty/AllWarranties";
import EditWarranty from "./pages/warranty/EditWarranty";

// Receipts
import CreateReceipt from "./pages/receipts/CreateReceipt";
import AllReceipts from "./pages/receipts/Allreceipts";
import EditReceipt from "./pages/receipts/EditReceipt";

// Maintenance
import CreateMaintenance from "./pages/maintenance/CreateMaintenance";
import AllMaintenance from "./pages/maintenance/AllMaintenance";
import EditMaintenance from "./pages/maintenance/EditMaintenance";

// Notifications
import AllNotifications from "./pages/Notifications/AllNotifications";

function App() {
  return (
    <div className="app-layout">

      <Navbar />

      <main className="main-content">
        <Routes>

          {/* Public Routes */}
          <Route path="/" element={<Homepage />} />
          <Route path="/sign-up" element={<SignupPage />} />
          <Route path="/sign-in" element={<SignInPage />} />

          {/* Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          {/* Products */}
          <Route
            path="/products"
            element={
              <ProtectedRoute>
                <CreateProduct />
              </ProtectedRoute>
            }
          />

          <Route
            path="/products/all"
            element={
              <ProtectedRoute>
                <AllProducts />
              </ProtectedRoute>
            }
          />

          <Route
            path="/products/edit/:id"
            element={
              <ProtectedRoute>
                <EditProduct />
              </ProtectedRoute>
            }
          />

          {/* Warranties */}
          <Route
            path="/warranties"
            element={
              <ProtectedRoute>
                <CreateWarranty />
              </ProtectedRoute>
            }
          />

          <Route
            path="/warranties/all"
            element={
              <ProtectedRoute>
                <AllWarranties />
              </ProtectedRoute>
            }
          />

          <Route
            path="/warranties/edit/:id"
            element={
              <ProtectedRoute>
                <EditWarranty />
              </ProtectedRoute>
            }
          />

          {/* Receipts routes */}
          <Route
            path="/receipts/CreateReceipt"
            element={
              <ProtectedRoute>
                <CreateReceipt />
              </ProtectedRoute>
            }
          />

          <Route
            path="/receipts/all"
            element={
              <ProtectedRoute>
                <AllReceipts />
              </ProtectedRoute>
            }
          />

          <Route
            path="/receipts/edit/:id"
            element={
              <ProtectedRoute>
                <EditReceipt />
              </ProtectedRoute>
            }
          />
          {/* Maintenance routes */}
          <Route
            path="/maintenance/CreateMaintenance"
            element={
              <ProtectedRoute>
                <CreateMaintenance />
              </ProtectedRoute>
            }
          />
          <Route
            path="/maintenance/all"
            element={
              <ProtectedRoute>
                <AllMaintenance />
              </ProtectedRoute>
            }
          />
          <Route
            path="/maintenance/edit/:id"
            element={
              <ProtectedRoute>
                <EditMaintenance />
              </ProtectedRoute>
            }
          />  

               {/* Notifications routes */}
          <Route
            path="/notifications/all"
            element={
              <ProtectedRoute>
                <AllNotifications />
              </ProtectedRoute>
            }
          />
          
        </Routes>

        
      </main>

    </div>
  );
}

export default App;
