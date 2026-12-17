import PluginConfig from "./types/PluginConfig"
import Handler from "./types/handler/base/Handler"
import CreateCatalogHandler from "./types/handler/media/catalog/CreateCatalogHandler"
import PluginSpec from "./types/PluginSpec"
import CreateResourceHandler from "./types/handler/media/CreateResourceHandler"
import CreatePluginSourceHandler from "./types/handler/plugin/source/CreatePluginSourceHandler"
import CreateHandler from "./types/handler/base/CreateHandler"
import CreatePluginFactoryHandler from "./types/handler/plugin/factory/CreatePluginFactoryHandler"
import AppApi from "./AppApi"
import CreateScreenHandler from "./types/handler/ui/screen/CreateScreenHandler"
import CreateMetaHandler from "./types/handler/media/meta/CreateMetaHandler"
import HandlerType from "./types/handler/base/HandlerType"
import DecoratorHandlerArgs from "./types/handler/decorator/DecoratorHandlerArgs"
import DecoratorHandlerResponse from "./types/handler/decorator/DecoratorHandlerResponse"
import CreateDecoratorHandler from "./types/handler/decorator/CreateDecoratorHandler"

// TODO add generator for metadata.json, file which will contain metadata on the current plugin and make it required to load plugins
export default class Plugin {
	readonly config: PluginConfig
	app: AppApi = {} as any // Stub, set before onLoad
	/**
	 * key is the handler id
	 */
	private handlers: Handler[] = []

	private counter = 0
	private loaded = false

	constructor(options: PluginConfig) {
		this.config = options
	}

	/**
	 * Called when plugin is loaded
	 */
	onLoad(callback: () => Promise<void>) {
		this.onLoadCallback = async () => {
			if (this.loaded) {
				console.warn(`Plugin ${this.config.id} is already loaded`)
				return
			}
			await callback()
			this.loaded = true
		}
	}

	/**
	 * Called when plugin is unloaded
	 */
	onUnload(callback: () => Promise<void>) {
		this.onUnloadCallback = async () => {
			if (!this.loaded) {
				console.warn(`Plugin ${this.config.id} is already unloaded`)
				return
			}
			await callback()
			this.loaded = false
		}
	}

	/**
	 * Type not defined
	 */
	defineHandler(handler: CreateHandler): string {
		const newHandler: Handler = {
			id: `${this.config.id}-custom-${this.counter++}`,
			...handler,
		}

		this.setHandler(newHandler)
		return newHandler.id
	}

	/**
	 * @see Handler
	 * Type not defined
	 */
	defineResourceHandler(handler: CreateResourceHandler): string {
		const newHandler: Handler = {
			id: `${this.config.id}-custom-resource-${this.counter++}`,
			name: `${this.config.name}`,
			options: [],
			...handler,
		}

		this.setHandler(newHandler)
		return newHandler.id
	}

	/**
	 * @see defineResourceHandler
	 */
	defineCatalogHandler(handler: CreateCatalogHandler): string {
		const type: HandlerType = "catalog"

		const newHandler: CreateResourceHandler = {
			id: `${this.config.id}-${type}-${this.counter++}`,
			name: `${this.config.name}`,
			...handler,
			type: type,
		}

		return this.defineResourceHandler(newHandler)
	}

	/**
	 * @see defineResourceHandler
	 */
	defineMetaHandler(handler: CreateMetaHandler): string {
		const type: HandlerType = "meta"

		const newHandler: CreateResourceHandler = {
			id: `${this.config.id}-${type}-${this.counter++}`,
			name: `${this.config.name}`,
			...handler,
			type: type,
		}

		return this.defineResourceHandler(newHandler)
	}

	definePluginSourceHandler(handler: CreatePluginSourceHandler): string {
		const type: HandlerType = "plugin-source"

		const newHandler: Handler = {
			id: `${this.config.id}-${type}-${this.counter++}`,
			...handler,
			type: type,
		}

		return this.defineHandler(newHandler)
	}

	definePluginFactoryHandler(handler: CreatePluginFactoryHandler): string {
		const type: HandlerType = "plugin-factory"

		const newHandler: Handler = {
			id: `${this.config.id}-${type}-${this.counter++}`,
			...handler,
			type: type,
		}

		return this.defineHandler(newHandler)
	}

	defineScreenHandler(handler: CreateScreenHandler): string {
		const type: HandlerType = "ui-screen"

		const newHandler: Handler = {
			id: `${this.config.id}-${type}-${this.counter++}`,
			...handler,
			type: type,
			callback: handler.callback as unknown as (
				args: any,
			) => Promise<any>,
		}

		return this.defineHandler(newHandler)
	}

	// TODO perhaps move to the app? and only in dev mode? perhaps as handler?
	private decoratorHandlerCallbackVerifier(
		callback: (
			args: DecoratorHandlerArgs,
		) => Promise<DecoratorHandlerResponse>,
	): (args: DecoratorHandlerArgs) => Promise<DecoratorHandlerResponse> {
		return async (
			args: DecoratorHandlerArgs,
		): Promise<DecoratorHandlerResponse> => {
			const result = await callback(args)

			if (
				result.handler.id !== args.handler.id ||
				result.handler.type !== args.handler.type
			) {
				throw new Error(
					`Handler decorator returned invalid result, undecorated with id ${args.handler.id} and type ${args.handler.type} decorated to id ${result.handler.id} and type ${result.handler.type}`,
				)
			}

			return result
		}
	}

	defineDecoratorHandler(handler: CreateDecoratorHandler): string {
		const type: HandlerType = "decorator"

		const newHandler: Handler = {
			id: `${this.config.id}-${type}-${this.counter++}`,
			...handler,
			type: type,
			callback: this.decoratorHandlerCallbackVerifier(handler.callback),
		}

		return this.defineHandler(newHandler)
	}

	// Used internally
	private async getSpec(): Promise<PluginSpec> {
		// if (!this.loaded) {
		// 	await this.onLoadCallback()
		// }

		return {
			config: this.config,
			handlers: this.handlers,
			onLoad: this.onLoadCallback,
			onUnload: this.onUnloadCallback,
		}
	}

	private setHandler(handler: Handler) {
		const existingHandler = this.handlers.find((o) => o.id === handler.id)

		// TODO only run in dev mode
		if (existingHandler) {
			this.handlers[this.handlers.indexOf(existingHandler)] = handler
			console.error(
				`OVERRIDING HANDLER WITH ID ${handler.id} FROM INSIDE THE SAME PLUGIN, THIS IS PROBABLY NOT INTENDED`,
			)
		} else {
			this.handlers.push(handler)
		}
	}

	private onLoadCallback: () => Promise<void> = async () => {
		this.loaded = true
	}

	private onUnloadCallback: () => Promise<void> = async () => {
		this.loaded = false
	}
}
