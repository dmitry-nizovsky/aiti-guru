import { ExpireTimeMins } from '../config';

export type IFetchRefreshOption = {
    refreshToken: string;
    expiresInMins?: number;
}

export type IRefreshResponse = {
    accessToken: string;
    refreshToken: string;
}

export const fetchRefresh = async ({ refreshToken, expiresInMins = ExpireTimeMins }: IFetchRefreshOption): Promise<IRefreshResponse> => {
    const response = await fetch('/dummy-api/auth/refresh', {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            refreshToken,
            expiresInMins,
        }),
        credentials: 'omit',
    });

    if (!response.ok) {
        throw new Error('Something went wrong')
    }

    return await response.json();
}
