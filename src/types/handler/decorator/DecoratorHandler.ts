import Handler from "../base/Handler"
import CreateDecoratorHandler from "./CreateDecoratorHandler"
import DecoratorHandlerArgs from "./DecoratorHandlerArgs"
import DecoratorHandlerResponse from "./DecoratorHandlerResponse"

// TODO do this for all the types
type DecoratorHandler<
	T extends DecoratorHandlerArgs = DecoratorHandlerArgs,
	R extends DecoratorHandlerResponse = DecoratorHandlerResponse,
> = CreateDecoratorHandler<T, R> & Handler<T, R> & {}

export default DecoratorHandler
