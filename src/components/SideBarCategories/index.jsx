import { FaAngleDown, FaUserCircle, FaLinkedin, FaInstagram, FaTiktok  } from "react-icons/fa";
import { FaPerson, FaPersonCircleQuestion  } from "react-icons/fa6";
import { GrUserWorker } from "react-icons/gr";
import { PiShovelFill } from "react-icons/pi";
import { TbMoodBoy } from "react-icons/tb";
import { useContext } from "react";
import { AppContext } from "../../Context/AppContext";
import { useNavigate } from "react-router-dom";
import onieLogo from '../../images/logo_onie.png';
import './SideBarCategories.css';

const listCategories = [
  {
    id: 1,
    name: "Población y Territorio",
    categories: [
      {
        name: "Población y Territorio",
        url: "poblacion-territorio",
        icon: <FaPerson />
      }
    ],
  },
  {
    id: 2,
    name: "Mercado Laboral",
    categories: [
      {
        name: "Ocupados",
        url: "ocupados",
        icon: <GrUserWorker />
      },
      {
        name: "Desocupados",
        url: "desocupados",
        icon: <FaPersonCircleQuestion  />
      },
      {
        name: "Informales",
        url: "informales",
        icon: <PiShovelFill />
      },
      {
        name: "Trabajo Infantil",
        url: "trabajo-infantil",
        icon: <TbMoodBoy />
      },
    ]
  },
  {
    id: 3,
    name: "Micronegocios",
    categories: [
      {
        name: "Ocupados",
        url: "ocupados"
      },
      {
        name: "Desocupados",
        url: "desocupados"
      },
      {
        name: "Informales",
        url: "informales"
      },
      {
        name: "Trabajo Infantil",
        url: "trabajo-infantil"
      },
    ]  },
];

export function SideBarCategories() {
  const { sideBarMobile } = useContext(AppContext)

  const navigate = useNavigate()

  return (
    <div className={sideBarMobile ? "sideBarCategories" : "sideBarCategories inactive"}>
      <div className="sideBarCategories-icon">
        <img src={onieLogo} alt="Observatorio Nacional de Información y Estadístcica" />
        <p>Observatorio Nacional de Información <br /> y Estadístcica</p>
      </div>

      {listCategories?.map((category) => (
        <div className="sideBarCategories-category">
          <p className="sideBarCategories-category__title">{category.name} <span><FaAngleDown /></span></p>

          <ul className="sideBarCategories-category__list">
            {category?.categories?.map(item => (
              <li onClick={() => navigate(item?.url)}><span>{item?.icon}</span> {item?.name}</li>
            ))}
          </ul>
        </div>
      ))}

      <div className="sideBarCategories-socialMedias">
        <span><a href="#"><FaUserCircle /></a></span>
        <span><a href="#"><FaLinkedin /></a></span>
        <span><a href="#"><FaInstagram /></a></span>
        <span><a href="#"><FaTiktok /></a></span>
      </div>
    </div>
  );
}
