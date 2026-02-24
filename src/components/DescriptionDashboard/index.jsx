import { useState } from 'react';
import './DescriptionDashboard.css';

export function DescriptionDashboard ({ title, description, linksDashboards }) {
  const [activedButton, setActivedButton] = useState("Nacional");

  return (
    <div className="descriptionDashboard">
      <h2 className="descriptionDashboard-title">{title}</h2>
      <p className="descriptionDashboard-description">{description}</p>

      <div className="descriptionDashboard-buttons">
        {linksDashboards?.map(item => (
        <button 
          key={item?.value}
          className={activedButton == item?.value ? "descriptionDashboard-buttons active" : "descriptionDashboard-buttons"}
          onClick={() => setActivedButton(item?.value)}
        >{item?.value}</button>  
        ))}
      </div>

      <div className="descriptionDashboard-dashboard">
        <iframe 
          title="jovenes_2" 
          src={linksDashboards?.find(item => item?.value == activedButton)?.url}
          frameborder="0"
          allowFullScreen="true"
        ></iframe>
      </div>
    </div>
  )
}