import BaseHandler from "./BaseHandler"
import { HandlerType } from "./HandlerType"

type CreateHandler<T = any, R = any> = BaseHandler<T, R> & {
	readonly type: HandlerType | string
}

export default CreateHandler
