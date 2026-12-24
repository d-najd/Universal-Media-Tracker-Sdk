import ResourceBrowseOptionArgs from "../browse-option/ResourceBrowseOptionArgs"
import ResourceHandlerArgs from "../ResourceHandlerArgs"

type CatalogHandlerArgs = ResourceHandlerArgs & {
	readonly options?: readonly ResourceBrowseOptionArgs[]
}

export default CatalogHandlerArgs
