import { UserStorage } from '../storage';
import { fetchRefresh } from './refresh';

export const fetchWithAuthorized = async (url: string, options: RequestInit) => {
    const data = UserStorage.get();
    const accessToken = data?.accessToken;
    const refreshToken = data?.refreshToken;

    if (!accessToken) {
        throw new Error('No access token found');
    }

    try {
        const response = await fetch(url, {
            ...options,
            headers: {
                ...options.headers,
                'Authorization': `Bearer ${accessToken}`,
            },
            credentials: 'omit',
        });

        if (response.status === 401 && refreshToken) {
            try {
                const refreshResponse = await fetchRefresh({ refreshToken });

                UserStorage.set(UserStorage.isRemember(), {
                    ...data,
                    accessToken: refreshResponse.accessToken,
                    refreshToken: refreshResponse.refreshToken,
                });

                return await fetch(url, {
                    ...options,
                    headers: {
                        ...options.headers,
                        'Authorization': `Bearer ${refreshResponse.accessToken}`,
                    },
                    credentials: 'omit',
                });
            } catch (error) {
                UserStorage.clear();
                throw error;
            }
        }

        return response;
    } catch (error) {
        throw new Error('Network error');
    }
};
