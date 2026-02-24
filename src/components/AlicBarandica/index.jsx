import { FaLinkedin } from "react-icons/fa";
import { AiFillProduct } from "react-icons/ai";
import { useContext } from "react";
import { AppContext } from "../../Context/AppContext";
import alicBarandica from '../../images/foto_linkedin.jpg';
import macroxmicro from '../../images/macroxmicro.png';
import './AlicBarandica.css';

export function AlicBarandica () {
  const { alicInfo } = useContext(AppContext);

  return (
    <div className={alicInfo ? "AlicBarandica active" : "AlicBarandica inactive"}>
      <div className="AlicBarandica-image">
        <img src={alicBarandica} alt="Alic Barandica" />
      </div>

      <h2 className="AlicBarandica-name">Alic Barandica</h2>
      <p className="AlicBarandica-description">Economista apasionado por los datos y el desarrollo de soluciones digítales.</p>

      <div className="AlicBarandica-options">
        
        <a href="#" className="AlicBarandica-options__item">
          <span><AiFillProduct /></span>
          <p>Proyectos</p>
        </a>

        <a href="#" className="AlicBarandica-options__item">
          <span><FaLinkedin /></span>
          <p>LinkedIn</p>
        </a>

        <a href="#" className="AlicBarandica-options__item">
          <span><img src={macroxmicro} alt="MacroxMicro" /></span>
          <p>MacroxMicro</p>
        </a>

      </div>
    </div>
  )
}