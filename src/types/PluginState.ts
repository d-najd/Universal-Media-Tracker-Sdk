import PluginConfig from "./PluginConfig"

type PluginState =
	| (PluginConfig & {
			/**
			 * The state of the plugin, I.E whether its loaded or not.
			 * This is not persisted, Same as {PluginConfig.status}
			 *
			 * loaded - In memory and loaded
			 * stored-pending - In memory but not loaded (not enabled)
			 * error - Not in memory, plugin errored during loading
			 */
			readonly loadedStatus: "loaded" | "stored-pending"
			/**
			 * Whether the plugin is enabled or disabled.
			 * This is persisted
			 */
			readonly status: "enabled" | "disabled"
			readonly url: string
			/**
			 * ID of the handler this was loaded with
			 */
			readonly handlerId: string
			/**
			 * ID of the plugin that loaded this plugin
			 * Planned to be used with plugin-factory to warn the user if the factory is
			 * removed
			 */
			readonly handlerPluginId: string
			readonly loadedFrom: "plugin-factory" | "plugin-source"
			/**
			 * Pre-computed based on what handlers are in the plugin, or user defined in {PluginConfig}
			 *
			 * @example if there is plugin factory plugin and if priority is not set then it should be -20000
			 */
			readonly priority: number
	  })
	| {
			readonly loadedStatus: "error"
			readonly url?: string
			readonly id?: string
			readonly error: Error
	  }

export default PluginState
