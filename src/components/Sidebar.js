import React from "react";
import { NavLink } from "react-router";

const Sidebar = () => {
  return (
    <div
      className="d-flex flex-column p-3 pt-5 min-vh-100 shadow-sm"
      style={{ backgroundColor: "rgb(43 80 109)" }}
    >
      <h5 className="mb-4 ms-3 text-white fw-bold">Dashboard</h5>
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-link rounded-3 mb-2 sidebar-link ${
                isActive ? "active-link" : "text-white"
              }`
            }
          >
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/products"
            className={({ isActive }) =>
              `nav-link rounded-3 mb-2 sidebar-link ${
                isActive ? "active-link" : "text-white"
              }`
            }
          >
            Get All Products
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
