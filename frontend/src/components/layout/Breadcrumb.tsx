import { Link, useLocation } from "react-router-dom";

export default function Breadcrumb() {
  const location = useLocation();
  const paths = location.pathname.split("/").filter(Boolean);

  return (
    <nav className="flex text-sm text-gray-500 mb-4 capitalize">
      <Link to="/" className="hover:text-blue-600">Home</Link>
      {paths.map((p, i) => {
        const url = `/${paths.slice(0, i + 1).join("/")}`;
        const isLast = i === paths.length - 1;
        return (
          <span key={i} className="flex items-center">
            <span className="mx-2 text-gray-400">/</span>
            {isLast ? (
              <span className="font-semibold text-gray-800">{p}</span>
            ) : (
              <Link to={url} className="hover:text-blue-600">{p}</Link>
            )}
          </span>
        );
      })}
    </nav>
  );
}