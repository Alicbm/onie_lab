import { DescriptionDashboard } from "../../components/DescriptionDashboard";

const linksDashboards = [
  {
    url: "https://app.powerbi.com/view?r=eyJrIjoiZDg4MTAwMTMtZTg4Zi00MTQ2LTgzZTUtZjc3Y2FlZDExMzc4IiwidCI6ImZkNjljZTFiLTIwYzYtNDJlYy1iNTRlLTZkMWIzODcwYWM2ZSIsImMiOjR9",
    value: "Nacional"
  },
  {
    url: "https://app.powerbi.com/view?r=eyJrIjoiMmVlMGJlZWQtNWQzMC00OGUxLThjYmMtYThlODFkZTRhYzZhIiwidCI6ImZkNjljZTFiLTIwYzYtNDJlYy1iNTRlLTZkMWIzODcwYWM2ZSIsImMiOjR9",
    value: "Departamental"
  }
];

export function Ocupados() {
  return (
    <DescriptionDashboard
      title="Personas Ocupadas"
      description="Encuentra información poblacional y territorial en el presente dashboard. Los datos aquí presentes están divididos por segmentos geograficos: total nacional, departamentos y regiones. Selecciona la opción que desees aquí abajo."
      linksDashboards={linksDashboards}
    />
  );
}
