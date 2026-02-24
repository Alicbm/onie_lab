import { DescriptionDashboard } from "../../components/DescriptionDashboard";

const linksDashboards = [
  {
    url: "https://app.powerbi.com/view?r=eyJrIjoiZTk5ZTE3MTAtZmZmNy00OTk0LTk3ODktMDlhOWJjZjIxNWU4IiwidCI6ImZkNjljZTFiLTIwYzYtNDJlYy1iNTRlLTZkMWIzODcwYWM2ZSIsImMiOjR9",
    value: "Nacional"
  },
  {
    url: "https://app.powerbi.com/view?r=eyJrIjoiNGIxNzBhNTUtZjU3Ny00MjkzLTgyM2MtNjUwMzRiZWQ0OWY2IiwidCI6ImZkNjljZTFiLTIwYzYtNDJlYy1iNTRlLTZkMWIzODcwYWM2ZSIsImMiOjR9",
    value: "Departamental"
  }
];



export function PoblacionTerritorio() {
  return (
    <DescriptionDashboard
      title="Población y Territorio"
      description="Encuentra información poblacional y territorial en el presente dashboard. Los datos aquí presentes están divididos por segmentos geograficos: total nacional, departamentos y regiones. Selecciona la opción que desees aquí abajo."
      linksDashboards={linksDashboards}
    />
  );
}
