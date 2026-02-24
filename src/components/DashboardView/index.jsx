import { Outlet } from "react-router-dom";
import { AlicBarandica } from "../AlicBarandica";
import { Header } from "../Header";
import { SideBarCategories } from "../SideBarCategories";
import './DashboardView.css';

export function DashboardView() {
  return (
    <div className="dashboardView">
      <div>
        <SideBarCategories />
      </div>
      <div className="dashboardView-content">
        <Header />
        <AlicBarandica />
        <Outlet />
      </div>
    </div>
  );
}
