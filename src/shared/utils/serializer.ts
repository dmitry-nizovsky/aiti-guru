export const serializerTo = <T>(data: T): string => {
    return JSON.stringify(data);
}

export const serializerFrom = <T>(raw: string): T => {
    return JSON.parse(raw);
}
