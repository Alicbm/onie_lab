import { DescriptionDashboard } from "../../components/DescriptionDashboard";

const linksDashboards = [
  {
    url: "https://app.powerbi.com/view?r=eyJrIjoiYWU4NDI3NDEtOTI0YS00MTk2LTg3OTgtYjkwZDJiODI3MmQ3IiwidCI6ImZkNjljZTFiLTIwYzYtNDJlYy1iNTRlLTZkMWIzODcwYWM2ZSIsImMiOjR9",
    value: "Nacional"
  },
  {
    url: "https://app.powerbi.com/view?r=eyJrIjoiMTZjODcxYmMtZWFiZS00MzZjLWFjOTItYmVjZjQ1YmU2OTYzIiwidCI6ImZkNjljZTFiLTIwYzYtNDJlYy1iNTRlLTZkMWIzODcwYWM2ZSIsImMiOjR9",
    value: "Departamental"
  }
];

export function Informales() {
  return (
    <DescriptionDashboard
      title="Trabajadores Informales"
      description="Encuentra información poblacional y territorial en el presente dashboard. Los datos aquí presentes están divididos por segmentos geograficos: total nacional, departamentos y regiones. Selecciona la opción que desees aquí abajo."
      linksDashboards={linksDashboards}
    />
  );
}
