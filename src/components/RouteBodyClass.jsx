import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function RouteBodyClass({ children }) {
    const location = useLocation();

    useEffect(() => {
        // Get the route part after the hash
        const rawPath = location.pathname || "/";
        const routeClass = rawPath
                .replace(/\//g, "-")   // replace slashes with dashes
                .replace(/^-/, "")     // remove leading dash
            || "home";             // default for "/"

        // Add class to <body>
        document.body.className = `route-${routeClass}`;

        return () => {
            document.body.className = "";
        };
    }, [location]);

    return children;
}

export default RouteBodyClass;