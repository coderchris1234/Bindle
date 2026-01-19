import React from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import MyOrders from "./pages/MyOrders";
import MarketPlace from "./pages/Marketplace";
import MyListing from "./pages/MyListing";
import Messages from "./pages/Messages";
import ManageListing from "./pages/ManageListing";
import ListingDetails from "./pages/ListingDetails";
import Loading from "./pages/Loading";
import Navbar from "./components/Navbar";

const App = () => {
  const { pathname } = useLocation();
  return (
    <div>
      {!pathname.includes("/admin") && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/marketplace" element={<MarketPlace />} />
        <Route path="/my-orders" element={<MyOrders />} />
        <Route path="/messages" element={<Messages />} />
        <Route path="/listing/:id" element={<ListingDetails />} />
        <Route path="/my-listing" element={<MyListing />} />
        <Route path="/create-listing" element={<ManageListing />} />
        <Route path="/edit-listing/:id" element={<ManageListing />} />
        <Route path="/loading" element={<Loading />} />
      </Routes>
    </div>
  );
};

export default App;
