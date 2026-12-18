/**
 * Type guard that narrows a value to a thenable (`PromiseLike`).
 *
 * @example
 * // Call a MaybePromise callback once, then guard the result:
 * const maybeResult = callback(args);
 * const result = isThenable(maybeResult)
 *   ? await maybeResult
 *   : maybeResult;
 *
 * @remarks
 * If you don't need to preserve synchronous execution, you can skip the guard
 * and just `await` — `await` on a plain value is a no-op, so it handles both
 * sync and async returns:
 *
 * ```ts
 * const result = await callback(args);
 * ```
 *
 * The guard is only needed when the sync path must stay sync (no microtask).
 *
 * @see {@link https://www.npmjs.com/package/is-thenable is-thenable} for the standard pattern.
 */
export function isThenable<T>(x: T | PromiseLike<T>): x is PromiseLike<T> {
	return (
		(typeof x === "object" || typeof x === "function") &&
		x !== null &&
		typeof (x as PromiseLike<T>).then === "function"
	)
}
