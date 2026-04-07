import { createContext, type PropsWithChildren, useEffect, useState } from 'react';
import type { IResponseLoginSuccess } from '../api';
import { UserStorage } from '../storage';

export const AuthContext = createContext<{ user: IResponseLoginSuccess | undefined; setUser: React.Dispatch<React.SetStateAction<IResponseLoginSuccess | undefined>> } | undefined>(undefined);

export type IAuthProviderProps = PropsWithChildren<unknown>;

export const AuthProvider = ({ children }: IAuthProviderProps) => {
    const [user, setUser] = useState<IResponseLoginSuccess | undefined>(UserStorage.get());
    const data = UserStorage.get();

    useEffect(() => {
        const handleStorageChange = () => {
            setUser(UserStorage.get());
        };

        UserStorage.subscribe(handleStorageChange);

        return () => {
            UserStorage.unsubscribe(handleStorageChange);
        };
    }, []);

    return (
        <AuthContext.Provider value={{ user: user || data, setUser }}>
            {children}
        </AuthContext.Provider>
    );
};
