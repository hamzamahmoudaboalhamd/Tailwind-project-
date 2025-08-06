import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
function Header() {
  const [links, setLinks] = useState([
    { name: "Features", anchor: "#features" },
    { name: "Team", anchor: "#team" },
    { name: "Signin", anchor: "#signin" },
  ]);
  const headerRef = useRef();
  useEffect(() => {
    window.addEventListener("scroll", () => {
      if (window.scrollY > 100) {
        headerRef.current.style.background = "#0c1524";
        headerRef.current.style.padding = "20px 0";
      } else {
        headerRef.current.style.background = "transparent";
        headerRef.current.style.padding = "60px 0";
      }
    });
  }, []);
  return (
    <header
      ref={headerRef}
      className="pt-[60px] fixed top-0 left-0 w-full z-50 transition-all duration-200"
    >
      <div className="container flex justify-between items-center gap-[30px] sm:gap-0 flex-col sm:flex-row">
        <Link to="/">
          <img
            src="/src/assets/images/logo.svg"
            alt="logo-img"
            className="w-[175px] h-[66px] object-contain"
          />
        </Link>
        <nav>
          <ul className="flex items-center gap-[50px] ">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.anchor}
                  className={`${link.name} opacity-[0.9] hover:opacity-[1] text-white font-normal hover:underline duration-200 transition-all`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;
