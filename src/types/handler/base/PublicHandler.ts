import Handler from "./Handler"

type PublicHandler<T = any, R = any> = Handler<T, R> & {
	readonly pluginId: string
	// type is not DecoratorHandler since that would create circular dependency
	readonly appliedDecorators: readonly PublicHandler[]
}

export default PublicHandler
