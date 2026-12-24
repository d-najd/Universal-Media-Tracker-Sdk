import PublicHandler from "../base/PublicHandler"
import CreateDecoratorHandler from "./CreateDecoratorHandler"
import DecoratorHandlerArgs from "./DecoratorHandlerArgs"
import DecoratorHandlerResponse from "./DecoratorHandlerResponse"

type DecoratorHandler<
	T extends DecoratorHandlerArgs = DecoratorHandlerArgs,
	R extends DecoratorHandlerResponse = DecoratorHandlerResponse,
> = CreateDecoratorHandler<T, R> & PublicHandler<T, R> & {}

export default DecoratorHandler
