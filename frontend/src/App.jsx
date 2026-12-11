import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";

import AdminLayout from "./admin/components/AdminLayout";
import AdminDashboard from "./admin/pages/AdminDashboard";
import AdminProducts from "./admin/pages/AdminProducts";
import AdminDocuments from "./admin/pages/AdminDocuments";
import AdminVideos from "./admin/pages/AdminVideos";
import AdminOrders from "./admin/pages/AdminOrders";
import AdminPayments from "./admin/pages/AdminPayments";
import AdminCustomers from "./admin/pages/AdminCustomers";
import AdminReports from "./admin/pages/AdminReports";
import AdminPaymentSettings from "./admin/pages/AdminPaymentSettings";
import AdminAccessManagement from "./admin/pages/AdminAccessManagement";

function CustomerLayout() {
  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>

      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="documents" element={<AdminDocuments />} />
          <Route path="videos" element={<AdminVideos />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="payments" element={<AdminPayments />} />
          <Route path="customers" element={<AdminCustomers />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="payment-settings" element={<AdminPaymentSettings />} />
          <Route path="access" element={<AdminAccessManagement />} />
        </Route>

        <Route path="/*" element={<CustomerLayout />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
