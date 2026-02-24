import { DescriptionDashboard } from "../../components/DescriptionDashboard";

const linksDashboards = [
  {
    url: "https://app.powerbi.com/view?r=eyJrIjoiMWZjNmQyOWYtM2I2Mi00ZjgxLTg3NzAtNTFmZDEyNjRhZmQ0IiwidCI6ImZkNjljZTFiLTIwYzYtNDJlYy1iNTRlLTZkMWIzODcwYWM2ZSIsImMiOjR9",
    value: "Nacional"
  },
  {
    url: "https://app.powerbi.com/view?r=eyJrIjoiYmQ3N2IxMjMtNTYzYy00NjE1LTk4YzEtZWVkZTNhMzZkNTVlIiwidCI6ImZkNjljZTFiLTIwYzYtNDJlYy1iNTRlLTZkMWIzODcwYWM2ZSIsImMiOjR9",
    value: "Departamental"
  }
];

export function Desocupados() {
  return (
    <DescriptionDashboard
      title="Personas Desocupadas"
      description="Encuentra información poblacional y territorial en el presente dashboard. Los datos aquí presentes están divididos por segmentos geograficos: total nacional, departamentos y regiones. Selecciona la opción que desees aquí abajo."
      linksDashboards={linksDashboards}
    />
  );
}
