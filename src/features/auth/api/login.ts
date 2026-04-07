export type IFetchLoginOption = {
    username: string;
    password: string;
    expiresInMins: number;
}

export type IResponseLoginSuccess = {
    id: number;
    username: string;
    email: string;
    firstName: string;
    lastName: string;
    gender: 'female' | 'male';
    image: string;
    accessToken: string;
    refreshToken: string;
}

export type IResponseLoginFail = {
    message: string;
}

export type IResponseLogin = IResponseLoginSuccess | IResponseLoginFail;

export const fetchLogin = async (opt: IFetchLoginOption) => {
    const response = await fetch('/dummy-api/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(opt),
        credentials: 'omit',
    });
    const data = await response.json() as IResponseLogin;

    if (!response.ok) {
        throw new Error((data as IResponseLoginFail).message)
    }

    return data as IResponseLoginSuccess;
}
