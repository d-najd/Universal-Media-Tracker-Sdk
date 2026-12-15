import HandlerDecorator from "../decorator/HandlerDecorator"
import Handler from "./Handler"

type PublicHandler<T = any, R = any> = Handler<T, R> & {
	readonly pluginId: string
	readonly appliedDecorators: readonly HandlerDecorator[]
}

export default PublicHandler
