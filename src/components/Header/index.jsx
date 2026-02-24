import { LuSearch } from "react-icons/lu";
import { RiMenuFold2Line, RiMenuUnfold2Line } from "react-icons/ri";
import { IoBagCheck } from "react-icons/io5";
import { TbVectorTriangle } from "react-icons/tb";
import { FaHome } from "react-icons/fa";
import { useContext } from "react";
import { AppContext } from "../../Context/AppContext";
import alicImage from "../../images/foto_linkedin.jpg";
import "./Header.css";

export function Header() {
  const { sideBarMobile, setSideBarMobile, alicInfo, setAlicInfo } =
    useContext(AppContext);

  return (
    <header className="header">
      <span
        className="header-menu"
        onClick={() => {
          setSideBarMobile(!sideBarMobile);
          setAlicInfo(false);
        }}
      >
        {!sideBarMobile ? <RiMenuFold2Line /> : <RiMenuUnfold2Line />}
      </span>

      <div className="header-search">
        <span>
          <LuSearch />
        </span>
        <input type="text" placeholder="Buscar..." />
      </div>

      <div className="header-text__photo">
        <ul className="header-listSections">
          <li>
            <a href="/">
              <span><FaHome /></span>
              Incio
            </a>
          </li>
          <li>
            <a
              href="https://alic-barandica.vercel.app/#/learnlytics/inicio"
              target="__blank"
            >
              <span><TbVectorTriangle />
              </span>
              Vertex
            </a>
          </li>
          <li>
            <a
              href="https://alic-barandica.vercel.app/"
              target="__blank"
              className="portfolio"
            >
              <span><IoBagCheck /></span>
              Portafolio
            </a>
          </li>
        </ul>

        <div className="header-image">
          <img
            src={alicImage}
            alt="Alic Barandica Mejía"
            onClick={() => {
              setAlicInfo(!alicInfo);
              setSideBarMobile(false);
            }}
          />
        </div>
      </div>
    </header>
  );
}
