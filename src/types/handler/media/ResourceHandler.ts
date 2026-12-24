import ResourceType from "./ResourceType"
import BaseResourceHandler from "./BaseResourceHandler"
import ResourceHandlerArgs from "./ResourceHandlerArgs"
import ResourceHandlerResponse from "./ResourceHandlerResponse"
import PublicHandler from "../base/PublicHandler"
import ResourceBrowseOption from "./browse-option/ResourceBrowseOption"

type ResourceHandler<
	T extends ResourceHandlerArgs = ResourceHandlerArgs,
	R extends ResourceHandlerResponse = ResourceHandlerResponse,
> = BaseResourceHandler<T, R> &
	PublicHandler<T, R> & {
		/**
		 * Displayed in the app
		 */
		readonly name: string
		readonly resourceType: ResourceType | string
		/**
		 * Empty list if no options
		 */
		readonly options: readonly ResourceBrowseOption[]
	}

export default ResourceHandler
