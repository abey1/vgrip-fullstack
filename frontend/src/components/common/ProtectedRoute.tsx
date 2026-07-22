import { Outlet } from "react-router-dom";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
    return children || <Outlet />;
}


// import { Navigate, Outlet } from "react-router-dom";

// export default function ProtectedRoute() {

//     const isAuthenticated = true; // Replace with Redux or auth hook

//     if (!isAuthenticated) {
//         return <Navigate to="/login" replace />;
//     }

//     return <Outlet />;
// }