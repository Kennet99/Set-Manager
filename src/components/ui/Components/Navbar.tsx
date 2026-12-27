import { NavLink } from "react-router";
import { Button } from "../button";

type NavbarProps = {
  onNewSongClick: () => void;
};

export const Navbar = ({ onNewSongClick }: NavbarProps) => {
  return (
    <>
      <div className="flex items-center justify-between h-20 flex items-center space-x-4 bg-gray-100 pl-8 pr-8">
        <nav className="flex flex-row gap-8">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/songs">Songs</NavLink>
        </nav>
        <Button className="w-fit" onClick={onNewSongClick}>
          New Song
        </Button>
      </div>
    </>
  );
};
