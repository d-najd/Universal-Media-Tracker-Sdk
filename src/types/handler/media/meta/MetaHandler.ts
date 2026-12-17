import MetaHandlerArgs from "./MetaHandlerArgs"
import MetaHandlerResponse from "./MetaHandlerResponse"
import Meta from "./Meta"
import CreateMetaHandler from "./CreateMetaHandler"
import PublicHandler from "../../base/PublicHandler"

type MetaHandler<R extends Meta = Meta> = CreateMetaHandler<R> &
	PublicHandler<MetaHandlerArgs, MetaHandlerResponse<R>> & {}

export default MetaHandler
