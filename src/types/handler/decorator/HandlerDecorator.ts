import {
	CreateHandlerDecorator,
	Handler,
	HandlerDecoratorArgs,
	HandlerDecoratorResponse,
} from "../../../index"

// TODO do this for all the types
type HandlerDecorator<
	T extends HandlerDecoratorArgs = HandlerDecoratorArgs,
	R extends HandlerDecoratorResponse = HandlerDecoratorResponse,
> = CreateHandlerDecorator<T, R> & Handler<T, R> & {}

export default HandlerDecorator
