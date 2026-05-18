import logger from '@/utils/logger';


type AnyFunction = (...args: any[]) => any;
export type ValidateFn<T extends any[]> = (...args: T) => string | null; // null = valid, string = error message

function getParamInfo<T extends AnyFunction>(func: T, args: Parameters<T>) {
    const fnStr = func.toString();
    let strResult = fnStr.slice(fnStr.indexOf('(') + 1, fnStr.indexOf(')')).match(/([^\s,]+)/g);
    let result = strResult === null ? [] : strResult;
    const myMap = Object.fromEntries(result.map((k, i) => [k, args[i]]));
    return myMap;
}

export function withValidation<T extends any[], R>(
    func: (...args: T) => R,
    validate: ValidateFn<T>
): (...args: T) => R {
    const wrapper = (...args: T): R => {
        const error = validate(...args);
        if (error) {
            const paramsInfo = getParamInfo(func, args)
            logger.error(`[${func.name}] Validation failed with input args: ${JSON.stringify(paramsInfo)}`);
            throw new Error(error);
        }
        return func(...args);
    };

    Object.defineProperty(wrapper, 'name', { value: func.name });
    return wrapper;
}