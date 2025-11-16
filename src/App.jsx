import Navbar from "./components/Navbar";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Services from "./components/Services";
import Flutter from "./components/Flutter";
import Web from "./components/Web";
import Uiux from "./components/Uiux";
import Protected from "./components/Protected";
import Login from "./components/Login";
import Register from "./components/Register";

function App() {

  const location = useLocation();

  // Hide navbar on login & register pages
  const hideNavbar =
    location.pathname === "/login" || location.pathname === "/register";

  return (
    <>
      {!hideNavbar && <Navbar />}

      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <Protected>
              <Home />
            </Protected>
          }
        />

        <Route
          path="/about"
          element={
            <Protected>
              <About />
            </Protected>
          }
        />

        <Route
          path="/contact"
          element={
            <Protected>
              <Contact />
            </Protected>
          }
        />

        <Route
          path="/services"
          element={
            <Protected>
              <Services />
            </Protected>
          }
        />

        <Route
          path="/web"
          element={
            <Protected>
              <Web />
            </Protected>
          }
        />

        <Route
          path="/flutter"
          element={
            <Protected>
              <Flutter />
            </Protected>
          }
        />

        <Route
          path="/uiux"
          element={
            <Protected>
              <Uiux />
            </Protected>
          }
        />

        {/* Default */}
        <Route path="*" element={<Login />} />
      </Routes>
    </>
  );
}

export default function WrappedApp() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
