import PublicHandler from "../../base/PublicHandler"
import CatalogHandlerArgs from "./CatalogHandlerArgs"
import CatalogHandlerResponse from "./CatalogHandlerResponse"
import CreateCatalogHandler from "./CreateCatalogHandler"
import MetaPreview from "./MetaPreview"

type CatalogHandler<R extends MetaPreview = MetaPreview> =
	CreateCatalogHandler<R> &
		PublicHandler<CatalogHandlerArgs, CatalogHandlerResponse<R>> & {}

export default CatalogHandler
