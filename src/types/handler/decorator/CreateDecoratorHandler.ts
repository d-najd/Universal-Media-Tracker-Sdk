import BaseHandler from "../base/BaseHandler"
import DecoratorHandlerArgs from "./DecoratorHandlerArgs"
import DecoratorHandlerResponse from "./DecoratorHandlerResponse"

/**
 * Decorates all the handlers after the decorator has been loaded (also prevents circular decoration),
 * if handler shouldn't be decorated just return early
 */
type CreateDecoratorHandler<
	T extends DecoratorHandlerArgs = DecoratorHandlerArgs,
	R extends DecoratorHandlerResponse = DecoratorHandlerResponse,
> = BaseHandler<T, R> & {}

export default CreateDecoratorHandler
