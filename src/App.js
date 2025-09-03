import React, { useState } from "react";
import "./App.css";
import "./index.css";
import { Routes, Route } from "react-router";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Sidebar from "./components/Sidebar";
import AddProduct from "./components/AddProduct";
import ProductDetails from "./components/ProductDetails";
// json-server --watch db.json --port 5000
function App() {
  return (
    <>
      <div
        className=" app " style={{ backgroundColor: '#496076' }}
      >
        <div className="container-fluid">
          <div className="row flex-nowrap">
            <div className="col-auto col-md-2 bg-light min-vh-100 p-0 shadow-sm sidebar_contaienr sidebar_edits">
              <Sidebar />
            </div>

            <div className="content_dashboard text-center">
              {" "}
              <div className="col py-4 ps-2 ms-5 content_dashboard">
                <div className="container">
                  <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="products" element={<Products />} />
                    <Route path="/products/add" element={<AddProduct />} />
                    <Route path="/products/:id" element={<ProductDetails />} />
                  </Routes>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
