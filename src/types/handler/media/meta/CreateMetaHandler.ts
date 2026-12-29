import BaseResourceHandler from "../BaseResourceHandler"
import ResourceType from "../ResourceType"
import MetaHandlerArgs from "./MetaHandlerArgs"
import MetaHandlerResponse from "./MetaHandlerResponse"
import CreateMeta from "./CreateMeta"

type CreateMetaHandler<R extends CreateMeta = CreateMeta> = BaseResourceHandler<
	MetaHandlerArgs,
	MetaHandlerResponse<R>
> & {
	readonly resourceType: ResourceType | string
}

export default CreateMetaHandler
