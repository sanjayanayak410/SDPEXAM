import { useParams, useSearchParams } from "react-router-dom";


export default function UserDetails() {
const { userId } = useParams();
const [searchParams] = useSearchParams();


const tab = searchParams.get("tab") || "profile";


return (
<div>
<h2>User ID: {userId}</h2>
<p>Active Tab: {tab}</p>
</div>
);
}