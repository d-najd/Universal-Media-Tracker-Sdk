import ResourceBrowseOptionArgs from "./browse-option/ResourceBrowseOptionArgs"

type ResourceHandlerArgs = {
	readonly options?: readonly ResourceBrowseOptionArgs[] // TODO Does meta need this?
}

export default ResourceHandlerArgs
