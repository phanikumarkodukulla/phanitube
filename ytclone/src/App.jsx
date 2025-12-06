import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "../src/pages/Home";
import Shorts from "../src/pages/Shorts";
import Music from "../src/pages/Music";
import Library from "../src/pages/Library";
import Settings from "../src/pages/Settings";
import Profile from "../src/pages/Profile";
import Search from "../src/pages/Search";
import "./App.css";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Search />} />
        <Route path="/shorts" element={<Shorts />} />
        <Route path="/music" element={<Music />} />
        <Route path="/library" element={<Library />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
