import { DescriptionDashboard } from "../../components/DescriptionDashboard";

const linksDashboards = [
  {
    url: "https://app.powerbi.com/view?r=eyJrIjoiMmZhMmE2NWYtYmExYy00MDBjLWFkYWUtNmMxZDdlYTA3OWFjIiwidCI6ImZkNjljZTFiLTIwYzYtNDJlYy1iNTRlLTZkMWIzODcwYWM2ZSIsImMiOjR9",
    value: "Nacional"
  }
];

export function TrabajoInfantil() {
  return (
    <DescriptionDashboard
      title="Trabajo Infantil"
      description="Encuentra información poblacional y territorial en el presente dashboard. Los datos aquí presentes están divididos por segmentos geograficos: total nacional, departamentos y regiones. Selecciona la opción que desees aquí abajo."
      linksDashboards={linksDashboards}
    />
  );
}
