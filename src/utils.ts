export function isThenable<T>(x: T | PromiseLike<T>): x is PromiseLike<T> {
	return (
		(typeof x === "object" || typeof x === "function") &&
		x !== null &&
		typeof (x as PromiseLike<T>).then === "function"
	)
}
