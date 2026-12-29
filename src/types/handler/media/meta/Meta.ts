import MetaPreview from "../catalog/MetaPreview"
import ResourceType from "../ResourceType"
import CreateMeta from "./CreateMeta"

type Meta = MetaPreview &
	CreateMeta & {
		readonly ids: readonly string[]
		/**
		 * content type should be retrieved from the mime type
		 */
		readonly type: ResourceType | string
		readonly name: string
		readonly poster: string
	}

export default Meta
