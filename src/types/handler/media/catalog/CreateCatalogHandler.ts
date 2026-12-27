import BaseResourceHandler from "../BaseResourceHandler"
import CatalogHandlerArgs from "./CatalogHandlerArgs"
import CatalogHandlerResponse from "./CatalogHandlerResponse"
import ResourceType from "../ResourceType"
import MetaPreview from "./MetaPreview"
import ResourceBrowseOption from "../browse-option/ResourceBrowseOption"

type CreateCatalogHandler<R extends MetaPreview = MetaPreview> =
	BaseResourceHandler<CatalogHandlerArgs, CatalogHandlerResponse<R>> & {
		readonly resourceType: ResourceType | string
		readonly options?: readonly ResourceBrowseOption[]
	}

export default CreateCatalogHandler
