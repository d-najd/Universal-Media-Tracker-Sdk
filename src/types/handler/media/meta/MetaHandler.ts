import MetaHandlerArgs from "./MetaHandlerArgs"
import MetaHandlerResponse from "./MetaHandlerResponse"
import CreateMetaHandler from "./CreateMetaHandler"
import ResourceHandler from "../ResourceHandler"
import Meta from "./Meta"

type MetaHandler<R extends Meta = Meta> = CreateMetaHandler<R> &
	ResourceHandler<MetaHandlerArgs, MetaHandlerResponse<R>> & {}

export default MetaHandler
