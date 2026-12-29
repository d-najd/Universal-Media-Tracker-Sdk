// TODO this should be refactored, valid should be something along the lines of:
// { status: "valid"; manifest: PluginManifest; getCode: () => MaybePromise<string> }
// This will allow for lazy loading and would allow the app to read the manifest first and show it to the user before loading the plugin fully
type PluginSourceHandlerResponse =
	| { readonly status: "valid"; readonly code: string } // //TODO perhaps add config also? since manifest should be persisted in the future as file?
	| { readonly status: "skip"; readonly reason?: string }
	| { readonly status: "invalid"; readonly reason: string }

export default PluginSourceHandlerResponse
