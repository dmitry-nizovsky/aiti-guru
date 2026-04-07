import { useNavigate } from 'react-router-dom';
import { useContext, useState } from 'react';
import { fetchLogin } from '../api';
import type { LoginFormValues } from '../forms/login';
import { UserStorage } from '../storage';
import { AuthContext } from '../providers/AuthProvider';

type IUseLoginOpt = {
    expiresInMins?: number
};

export const useLogin = ({ expiresInMins = 2 }: IUseLoginOpt) => {
    const navigate = useNavigate();
    const authContext = useContext(AuthContext);
    const [error, setError] = useState<string | undefined>(undefined);
    const login = async({ username, password, remember }: LoginFormValues) => {
        try {
            const data = await fetchLogin({ username, password, expiresInMins: expiresInMins });

            UserStorage.set(remember, data);
            authContext?.setUser(data);

            navigate('/');
        } catch (err: unknown) {
            setError((err as Error).message);
        }
    }

    return {
        error,
        login,
    }
};
