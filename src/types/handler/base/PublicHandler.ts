import Handler from "./Handler"

type PublicHandler<T = any, R = any> = Handler<T, R> & {
	readonly pluginId: string
	readonly appliedDecorators: readonly PublicHandler[]
}

export default PublicHandler
