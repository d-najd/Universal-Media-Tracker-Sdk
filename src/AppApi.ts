import DirStorage from "./storage/directory-storage/DirStorage"
import IdStorage from "./storage/id-storage/IdStorage"
import PublicHandler from "./types/handler/base/PublicHandler"
import PluginState from "./types/PluginState"

export default interface AppApi {
	plugin: AppPluginsApi
	storage: StorageApi

	isDev: boolean
}

export interface AppPluginsApi {
	getPluginStates(): readonly PluginState[]
	getMatchingHandlers(
		condition: (handler: PublicHandler) => boolean,
	): readonly PublicHandler[]
	invokeCallbackOnHandler<T, R>(id: string, args: T): Promise<R>
}

export interface StorageApi {
	/**
	 * Path-based storage for arbitrary app data, configs, logs, etc.
	 */
	paths: DirStorage

	/**
	 * ID-based storage for media entities with multiple aliases.
	 */
	media: IdStorage

	factory: StorageFactoryApi
}

export interface StorageFactoryApi {
	createDirIdStorage(storage: DirStorage, name: string): Promise<IdStorage>
}
