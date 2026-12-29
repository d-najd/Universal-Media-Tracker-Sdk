import CreateMeta from "./CreateMeta"
import ResourceHandlerResponse from "../ResourceHandlerResponse"

type MetaHandlerResponse<R extends CreateMeta = CreateMeta> =
	ResourceHandlerResponse<R> & {}

export default MetaHandlerResponse
