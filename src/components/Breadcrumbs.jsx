// Breadcrumbs.jsx
import { useLocation, Link } from "react-router-dom";
import { pathLabelMap } from "../config/menuSections";

export default function Breadcrumbs() {
  const location = useLocation();
  const label = pathLabelMap[location.pathname];

  return (
    <div className="breadcrumbs text-sm">
      <ul>
        <li>
          <Link to="/" className="text-base-content/60 hover:text-base-content">
            Home
          </Link>
        </li>
        {label && <li className="font-medium">{label}</li>}
      </ul>
    </div>
  );
}
