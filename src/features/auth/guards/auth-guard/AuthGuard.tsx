import { Navigate, Outlet } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '../../providers/AuthProvider';

export const AuthGuard = () => {
    const userData = useContext(AuthContext);

    if (!userData?.user) {
        return <Navigate to="/login" replace />;
    }

  return <Outlet />;
};
