import { NavLink } from "react-router";
import { Button } from "../button";

type NavbarProps = {
  onNewSongClick: () => void;
};

export const Navbar = ({ onNewSongClick }: NavbarProps) => {
  return (
    <>
      <div className="sticky top-0 z-50 flex shrink-0 items-center justify-between bg-gray-100 px-4 h-16">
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
