import { NavLink } from "react-router";

export const Navbar = () => {
  return (
    <nav className="h-20 flex items-center space-x-4 bg-gray-100 pl-8 pr-8">
      <NavLink to="/">Home</NavLink>
      <NavLink to="/songs">Songs</NavLink>
    </nav>
  );
};
