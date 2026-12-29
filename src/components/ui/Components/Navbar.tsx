import { NavLink } from "react-router";
import { Button, buttonVariants } from "../button";

type NavbarProps = {
  onNewSongClick: () => void;
};

export const Navbar = ({ onNewSongClick }: NavbarProps) => {
  // const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  //   buttonVariants({
  //     variant: "ghost",
  //     className: isActive
  //       ? "bg-primary text-primary-foreground hover:bg-primary"
  //       : "text-muted-foreground",
  //   });

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-4 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "bg-primary text-primary-foreground"
        : "text-gray-600 hover:bg-gray-200 hover:text-gray-900"
    }`;

  return (
    <>
      <div className="sticky top-0 z-50 flex shrink-0 items-center justify-between bg-gray-100 px-4 h-16">
        <nav className="flex flex-row gap-4">
          <Button
            variant="link"
            className={navLinkClass({
              isActive: window.location.pathname === "/",
            })}
          >
            <NavLink to="/">Home</NavLink>
          </Button>
          <Button
            variant="link"
            className={navLinkClass({
              isActive: window.location.pathname === "/songs",
            })}
          >
            <NavLink to="/songs">Songs</NavLink>
          </Button>
        </nav>
        <Button className="w-fit" onClick={onNewSongClick}>
          New Song
        </Button>
      </div>
    </>
  );
};
