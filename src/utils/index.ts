import { AnyFunction, errorWrapper } from '@/utils/errorWrapper';
import { ValidateFn, withValidation } from '@/utils/withValidation';

export function loggerWrapper<T extends AnyFunction>(
    func: T,
    validate?: ValidateFn<Parameters<T>>
): T {
    const validated = validate ? withValidation(func, validate) : func;
    return errorWrapper(validated as T) as T;
}