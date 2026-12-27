import ResourceBrowseOption from "../browse-option/ResourceBrowseOption"
import ResourceHandler from "../ResourceHandler"
import CatalogHandlerArgs from "./CatalogHandlerArgs"
import CatalogHandlerResponse from "./CatalogHandlerResponse"
import CreateCatalogHandler from "./CreateCatalogHandler"
import MetaPreview from "./MetaPreview"

type CatalogHandler<R extends MetaPreview = MetaPreview> =
	CreateCatalogHandler<R> &
		ResourceHandler<CatalogHandlerArgs, CatalogHandlerResponse<R>> & {
			/**
			 * Empty list if no options
			 */
			readonly options: readonly ResourceBrowseOption[]
		}

export default CatalogHandler
