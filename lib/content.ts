export const isTodo = (v: string) => v.startsWith('TODO');
export const visible = (v: string, prod = process.env.NODE_ENV === 'production') => !(prod && isTodo(v));
