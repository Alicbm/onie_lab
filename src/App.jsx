import { HashRouter, Route, Routes } from "react-router-dom";
import { AppProvider } from "./Context/AppContext";
import { DashboardView } from "./components/DashboardView";
import { PoblacionTerritorio } from "./pages/PoblacionTerritorio";
import { TrabajoInfantil } from "./pages/TrabajoInfantil";
import { Informales } from "./pages/Informales";
import { Desocupados } from "./pages/Desocupados";
import { Ocupados } from "./pages/Ocupados";
import "./App.css";

function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route path="/dashboards" element={<DashboardView />}>
            <Route path="poblacion-territorio" element={<PoblacionTerritorio />} />
            <Route path="ocupados" element={<Ocupados />} />
            <Route path="desocupados" element={<Desocupados />} />
            <Route path="informales" element={<Informales />} />
            <Route path="trabajo-infantil" element={<TrabajoInfantil />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppProvider>
  );
}

export default App;
