import Plugin from "../../../../Plugin"

type PluginFactoryHandlerResponse =
	| { readonly status: "valid"; readonly plugin: Plugin } //TODO perhaps add config also? since manifest should be persisted in the future as file? or perhaps in this case we have config in Plugin so its not needed?
	| { readonly status: "skip"; readonly reason?: string }
	| { readonly status: "invalid"; readonly reason: string }

export default PluginFactoryHandlerResponse
