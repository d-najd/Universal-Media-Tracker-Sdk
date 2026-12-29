import Plugin from "../../../../Plugin"

// TODO this should be refactored, valid should be something along the lines of:
// { status: "valid"; manifest: PluginManifest; getPlugin: () => MaybePromise<Plugin> }
// This will allow for lazy loading and would allow the app to read the manifest first and show it to the user before loading the plugin fully
type PluginFactoryHandlerResponse =
	| { readonly status: "valid"; readonly plugin: Plugin } //TODO perhaps add config also? since manifest should be persisted in the future as file? or perhaps in this case we have config in Plugin so its not needed?
	| { readonly status: "skip"; readonly reason?: string }
	| { readonly status: "invalid"; readonly reason: string }

export default PluginFactoryHandlerResponse
