import { Link } from "react-router-dom";


const users = [
{ id: "101", name: "Amit" },
{ id: "102", name: "Sanjay" },
{ id: "103", name: "Riya" }
];


export default function Users() {
return (
<div>
<h2>Users List</h2>
<ul>
{users.map(user => (
<li key={user.id}>
<Link to={`/dashboard/users/${user.id}`}>{user.name}</Link>
</li>
))}
</ul>
</div>
);
}