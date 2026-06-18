import { memo } from "react";
import ThemeToggle from "./ThemeToggle";

function Header() {
  return (
    <div>
      <div>Unsplash Gallery</div>
      <ThemeToggle />
    </div>
  );
}

export default memo(Header);
