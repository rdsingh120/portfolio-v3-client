import Avatar from "./Avatar";
import ColorMode from "./ColorMode";
import NavLinks from "./NavLinks";

const Navbar = () => {
  return (
    <div className="flex gap-5 justify-center md:justify-between items-center mx-24 pt-5">
      <Avatar />
      <NavLinks />
      <ColorMode />
    </div>
  );
};
export default Navbar;
