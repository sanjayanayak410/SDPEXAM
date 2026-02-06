import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";


export default function DashboardLayout() {
return (
<div style={{ display: "flex" }}>
<Sidebar />
<div style={{ marginLeft: "20px", flex: 1 }}>
<Outlet />
</div>
</div>
);
}