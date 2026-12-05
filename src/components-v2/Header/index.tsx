import {
  faAngleRight,
  faBars,
  faMagnifyingGlass,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { assetUrl } from "../../lib/assetUrl";
import logo from "../../../assets/images/logo_trans_02.png";
import { useEffect, useState } from "react";
import classNames from "classnames";

const HEADER_LINKS = [
  {
    label: "Home",
    href: assetUrl(""),
  },
  {
    label: "Game Updates",
    href: assetUrl("tags/game-updates"),
  },
];

const Header = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const home = assetUrl("");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className={classNames("p-6 z-50 sticky top-0 bg-brand-muted backdrop-blur-xl outline-1 outline-brand-foreground/10 transition-all", {
        "outline": isScrolled && !isSidebarOpen,
      })}>
        <div className="flex items-center gap-12 max-w-[1200px] mx-auto">
          <a href={home}>
            <img src={logo} className="w-40" alt="Tamaweb" />
          </a>
          <div className="flex items-center gap-6 font-bold w-full max-sm:hidden">
            {HEADER_LINKS.map((link) => (
              <a className="hover:underline" key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
            <div className="ml-auto flex items-center gap-2">
              {false && <button
                type="button"
                aria-label="Search"
                className="flex items-center justify-center size-10 rounded-full border border-brand-foreground/20 text-brand-foreground hover:bg-brand-muted/60 transition-colors"
              >
                <FontAwesomeIcon icon={faMagnifyingGlass} size="sm" />
              </button>}
              <a
                className="flex items-center gap-1.5 h-10 px-4 rounded-full bg-accent text-accent-foreground no-underline hover:bg-accent/90 transition-colors"
                href="https://tamawebgame.github.io/"
              >
                Play Tamaweb <FontAwesomeIcon size="sm" icon={faAngleRight} />
              </a>
            </div>
          </div>
          <div className="max-sm:flex hidden flex-grow justify-end">
            <button onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
              <FontAwesomeIcon icon={isSidebarOpen ? faXmark : faBars} size="lg" />
            </button>
          </div>
        </div>
      </div>

      <div className={classNames("max-sm:block hidden pointer-events-none bg-brand-muted h-fit w-full fixed left-0 z-40 transition-all border-b border-brand-foreground/10 py-6 pt-3 px-8", {
        "max-sm:pointer-events-auto opacity-100": isSidebarOpen,
        "opacity-0 -translate-y-6": !isSidebarOpen
      })}>
        <div className="flex flex-col justify-center items-start gap-4 font-bold w-full h-full">
          {HEADER_LINKS.map((link) => (
            <a onClick={() => setIsSidebarOpen(false)} className="flex items-center justify-between w-full bg-brand-foreground/5 p-2 outline outline-1 outline-brand-foreground/10 px-4 rounded-md" key={link.label} href={link.href}>
              {link.label}
              <FontAwesomeIcon icon={faAngleRight} size="sm" className="text-brand-foreground/50" />
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default Header;
