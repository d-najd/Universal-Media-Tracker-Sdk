import MetaPreview from "./MetaPreview"
import ResourceHandlerResponse from "../ResourceHandlerResponse"

type CatalogHandlerResponse<R extends MetaPreview = MetaPreview> =
	ResourceHandlerResponse<readonly R[]> & {}

export default CatalogHandlerResponse
