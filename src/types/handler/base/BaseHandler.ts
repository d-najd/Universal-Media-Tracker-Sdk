import MaybePromise from "../../MaybePromise"
import { HandlerType } from "./HandlerType"

/**
 * Less strict version because helper scripts define default type and id
 * @see Handler
 */
type BaseHandler<T = any, R = any> = {
	readonly id?: string
	readonly type?: HandlerType | string
	readonly callback: (args: T) => MaybePromise<R>
}

export default BaseHandler
