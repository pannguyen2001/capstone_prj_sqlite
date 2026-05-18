import logger from '@/utils/logger';

export type AnyFunction = (...args: any[]) => any;

export function errorWrapper<T extends AnyFunction>(func: T): T {
    const wrapper = function (...args: Parameters<T>): ReturnType<T> {
        try {
            const result = func(...args);
            // handle async functions too
            if (result && result instanceof Promise) {
                return result.catch((error: unknown) => {
                    throw error; // re-throw to not swallow async errors
                }) as ReturnType<T>;
            }
            return result;
        } catch (error: unknown) {
            logger.error(`[${func.name}]`, error);
            throw error; // re-throw so caller knows it failed
        }
    };

    // preserve original function name for logger readability
    Object.defineProperty(wrapper, 'name', { value: func.name });
    return wrapper as T;
}