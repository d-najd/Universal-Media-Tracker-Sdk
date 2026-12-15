import {
	CreateDecoratorHandler,
	DecoratorHandlerArgs,
	DecoratorHandlerResponse,
	Handler,
} from "../../../index"

// TODO do this for all the types
type DecoratorHandler<
	T extends DecoratorHandlerArgs = DecoratorHandlerArgs,
	R extends DecoratorHandlerResponse = DecoratorHandlerResponse,
> = CreateDecoratorHandler<T, R> & Handler<T, R> & {}

export default DecoratorHandler
