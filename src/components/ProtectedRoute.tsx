import { Navigate } from "react-router-dom";
import { useAppSelector } from "../app/hooks";

interface Props {
    children: React.ReactNode;
}

const ProtectedRoute = ({ children }: Props) => {
    const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);


    if (!isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;