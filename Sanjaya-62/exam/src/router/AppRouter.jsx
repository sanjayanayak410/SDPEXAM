import { Routes, Route } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Home from "../pages/Home";
import Dashboard from "../pages/Dashboard";
import Users from "../pages/Users";
import UserDetails from "../pages/UserDetails";
import Settings from "../pages/Settings";
import NotFound from "../pages/NotFound";


export default function AppRouter() {
return (
<Routes>
<Route path="/" element={<MainLayout />}>
<Route index element={<Home />} />


<Route path="dashboard" element={<DashboardLayout />}>
<Route index element={<Dashboard />} />
<Route path="users" element={<Users />} />
<Route path="users/:userId" element={<UserDetails />} />
<Route path="settings" element={<Settings />} />
</Route>


<Route path="*" element={<NotFound />} />
</Route>
</Routes>
);
}