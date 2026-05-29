import { NavLink, Route, Routes } from "react-router-dom";
import "./index.css";
import Dashboard from "./Dashboard";
import Stol from "./Stol";
import Hisobot from "./Hisobot";
import Statistika from "./Statistika";

function App() {
  return (
    <div className="app-shell">
      <div className="sidebar">
        <div className="brand">
          <span className="brand-mark">8</span>
          <span>BILLIARD CLUB</span>
        </div>

        <div className="sidebar-nav">
          <NavLink className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} to="/">Dashboard</NavLink>
          <NavLink className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} to="/stollar">Stollar</NavLink>
          <NavLink className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} to="/statistika">Statistika</NavLink>
          <NavLink className={({ isActive }) => isActive ? "nav-item active" : "nav-item"} to="/hisobotlar">Hisobotlar</NavLink>
        </div>
      </div>

      <div className="app-main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/stollar" element={<Stol />} />
          <Route path="/hisobotlar" element={<Hisobot />} />
          <Route path="/statistika" element={<Statistika />} />
        </Routes>
      </div>
    </div>
  );
}

export default App
