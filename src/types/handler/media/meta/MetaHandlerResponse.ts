import CreateMeta from "./CreateMeta"
import ResourceHandlerResponse from "../ResourceHandlerResponse"
import Meta from "./Meta"

type MetaHandlerResponse<R extends CreateMeta = Meta> =
	ResourceHandlerResponse<R> & {}

export default MetaHandlerResponse
