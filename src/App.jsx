import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";

import Marketplace from "./pages/Marketplace";
import Discover from "./pages/Discover";
import Profile from "./pages/Profile";
import CreateObject from "./pages/CreateObject";
import ObjectDetail from "./pages/ObjectDetail";
import Notifications from "./pages/Notifications";
import MyObjects from "./pages/MyObjects";
import Trades from "./pages/Trades";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import Auctions from "./pages/Auctions";
import AuctionDetail from "./pages/AuctionDetail";

export default function App() {
  return (
    <>
      <Navbar />   {/* 👈 NAVBAR APARECE EN TODAS LAS PÁGINAS */}

      <Routes>
        <Route path="/" element={<Marketplace />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/create-object"
          element={
            <ProtectedRoute>
              <CreateObject />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-objects"
          element={
            <ProtectedRoute>
              <MyObjects />
            </ProtectedRoute>
          }
        />

        <Route path="/objects/:id" element={<ObjectDetail />} />

        {/* Subastas */}
        <Route path="/auctions" element={<Auctions />} />
        <Route path="/auction/:id" element={<AuctionDetail />} />

        <Route
          path="/notifications"
          element={
            <ProtectedRoute>
              <Notifications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/trades/:tradeId"
          element={
            <ProtectedRoute>
              <Trades />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}