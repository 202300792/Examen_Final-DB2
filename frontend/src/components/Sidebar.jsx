import React from "react";
import { Link, useLocation } from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { name: "Dashboard", path: "/" },
    { name: "Royalties", path: "/royalties" },
    { name: "Top 10", path: "/top10" },
    { name: "Artists", path: "/artists" },
    { name: "Users", path: "/users" },
    { name: "Zombies", path: "/zombies" },
  ];

  return (
    <aside className="w-64 bg-gray-800 text-white min-h-screen p-6">
      <h2 className="text-2xl font-bold mb-6">Apple Music Admin</h2>
      <ul className="space-y-4">
        {links.map(link => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={`block p-2 rounded hover:bg-gray-700 ${
                location.pathname === link.path ? "bg-gray-700 font-semibold" : ""
              }`}
            >
              {link.name}
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default Sidebar;
