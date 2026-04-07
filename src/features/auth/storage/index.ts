import { serializerFrom, serializerTo } from '../../../shared/utils/serializer';
import type { IResponseLoginSuccess } from '../api';

export const STORAGE_KEY_AUTH = 'AUTH';
export const STORAGE_KEY_REMEMBER = 'AUTH_REMEMBER';

export class UserStorage {
    private static callbacks: (() => void)[] = [];

    constructor() {}

    static subscribe(callback: () => void) {
        this.callbacks.push(callback);
    }

    static unsubscribe(callback: () => void) {
        this.callbacks = this.callbacks.filter((cb) => cb !== callback);
    }

    static isRemember() {
        const rememberMe = localStorage.getItem(STORAGE_KEY_REMEMBER);

        return rememberMe === 'remember';
    }

    static get() {
        const rememberMe = localStorage.getItem(STORAGE_KEY_REMEMBER);
        const storage = rememberMe === 'remember' ? localStorage : sessionStorage;
        const raw = storage.getItem(STORAGE_KEY_AUTH);

        if (!raw) {
            return undefined;
        }

        try {
            return serializerFrom<IResponseLoginSuccess>(raw);
        } catch {
            return undefined;
        }
    }

    static set(remember: boolean, data: IResponseLoginSuccess) {
        localStorage.setItem(STORAGE_KEY_REMEMBER, remember ? 'remember' : 'no-remember');

        if (remember) {
            localStorage.setItem(STORAGE_KEY_AUTH, serializerTo<IResponseLoginSuccess>(data));
        } else {
            sessionStorage.setItem(STORAGE_KEY_AUTH, serializerTo<IResponseLoginSuccess>(data));
        }

        this.callbacks.forEach((callback) => callback());
    }

    static clear() {
        localStorage.removeItem(STORAGE_KEY_REMEMBER);
        localStorage.removeItem(STORAGE_KEY_AUTH);
        sessionStorage.removeItem(STORAGE_KEY_AUTH);

        this.callbacks.forEach((callback) => callback());
    }
}