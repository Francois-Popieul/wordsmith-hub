import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth/useAuth";

interface ProtectedRouteProps {
    children: React.ReactNode;
}

function ProtectedRoute({ children }: ProtectedRouteProps) {
    const { status, retrySession } = useAuth();
    if (status === "checking") return <p>Vérification de la session…</p>;
    if (status === "error") {
        return <div><p>Impossible de vérifier la session.</p><button onClick={retrySession}>Réessayer</button></div>;
    }
    if (status === "unauthenticated") {
        return <Navigate to="/login" replace />;
    }
    return <>{children}</>;
}

export default ProtectedRoute;