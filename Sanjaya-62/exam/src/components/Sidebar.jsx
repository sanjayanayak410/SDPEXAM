import { NavLink } from "react-router-dom";


export default function Sidebar() {
return (
<aside>
<ul>
<li><NavLink to="/dashboard">Overview</NavLink></li>
<li><NavLink to="/dashboard/users">Users</NavLink></li>
<li><NavLink to="/dashboard/settings">Settings</NavLink></li>
</ul>
</aside>
);
}