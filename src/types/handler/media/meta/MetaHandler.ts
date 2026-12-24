import MetaHandlerArgs from "./MetaHandlerArgs"
import MetaHandlerResponse from "./MetaHandlerResponse"
import Meta from "./Meta"
import CreateMetaHandler from "./CreateMetaHandler"
import ResourceHandler from "../ResourceHandler"

type MetaHandler<R extends Meta = Meta> = CreateMetaHandler<R> &
	ResourceHandler<MetaHandlerArgs, MetaHandlerResponse<R>> & {}

export default MetaHandler
