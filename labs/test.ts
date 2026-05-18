import logger from "@utils/logger";


// ====================================================================================================================================
/**
 * Check create db table
*/

import { sqliteConnect } from "@/configs/database";
import { loggerWrapper } from "@/utils";

const db = sqliteConnect()


// ====================================================================================================================================
/**
 * Template pattern for logger wrapper
*/

function _divide(a: number, b: number): number {
  return a / b;
}
export const divide = loggerWrapper(
  _divide,
  (a, b) => b === 0 ? 'Cannot divide by zero' : null
);

divide(1, 0)


// ====================================================================================================================================
/**
 * validation and error catch inside 1 logger wrapper function
 */

type AnyFunction = (...args: any[]) => any;
type ValidateFn<T extends any[]> = (...args: T) => string | null;

function getParamInfo<T extends AnyFunction>(func: T, args: Parameters<T>) {
  const fnStr = func.toString();
  let strResult = fnStr.slice(fnStr.indexOf('(') + 1, fnStr.indexOf(')')).match(/([^\s,]+)/g);
  let result = strResult === null ? [] : strResult;
  const myMap = Object.fromEntries(result.map((k, i) => [k, args[i]]));
  return myMap;
}

export function loggerWrapper2<T extends AnyFunction>(
  func: T,
  validate?: ValidateFn<Parameters<T>>
): T {
  const wrapper = function (...args: Parameters<T>): ReturnType<T> {
    // validation block
    if (validate) {
      const error = validate(...args);
      if (error) {
        const paramsInfo = getParamInfo(func, args)
        logger.error(`[${func.name}] Validation failed with input args: ${JSON.stringify(paramsInfo)}`);
        throw new Error(error);
      }
    }

    // logic block
    try {
      const result = func(...args);
      if (result instanceof Promise) {
        return result.catch((error: unknown) => {
          logger.error(`[${func.name}] Error occured`)
          throw error;
        }) as ReturnType<T>;
      }
      return result;
    } catch (error: unknown) {
      logger.error(`[${func.name}] Error occured`)
      throw error;
    }
  };

  Object.defineProperty(wrapper, 'name', { value: func.name });
  return wrapper as T;
}

const divide2 = loggerWrapper2(_divide, (a, b) => b === 0 ? 'Cannot divide by zero' : null)
divide2(1, 0)