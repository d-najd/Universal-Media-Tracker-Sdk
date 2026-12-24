import Plugin from "../../../../Plugin"

type PluginFactoryHandlerResponse =
	| { readonly status: "valid"; readonly plugin: Plugin } //TODO perhaps add config also? since manifest should be persisted in the future as file?
	| { readonly status: "skip"; readonly reason?: string }
	| { readonly status: "invalid"; readonly reason: string }

export default PluginFactoryHandlerResponse
