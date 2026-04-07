import { useCallback, memo } from 'react';
import { LoginFormComponent, type LoginFormValues } from '../../forms/login';
import { useLogin } from '../../hooks/useLogin';

export const LoginComponent = memo(() => {
    const { login, error } = useLogin({ expiresInMins: 30 });
    const handleSubmit = useCallback(async (data: LoginFormValues) => {
        await login(data);
    }, []);

    return (
        <LoginFormComponent onSubmit={handleSubmit} error={error} />
    );
});
