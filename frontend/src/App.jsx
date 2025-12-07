import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Royalties from "./pages/Royalties";
import Top10 from "./pages/Top10";
import Artists from "./pages/Artists";
import Users from "./pages/Users";
import Zombies from "./pages/Zombies";

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 p-6">
          <Navbar />
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/royalties" element={<Royalties />} />
            <Route path="/top10" element={<Top10 />} />
            <Route path="/artists" element={<Artists />} />
            <Route path="/users" element={<Users />} />
            <Route path="/zombies" element={<Zombies />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
