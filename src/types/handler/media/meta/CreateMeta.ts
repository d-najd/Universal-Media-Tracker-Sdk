import ResourceType from "../ResourceType"

/**
 * undefined fields will be fetched from MetaPreview
 *
 * TODO consider what to do in this case
 * If field that needs to be fetched from the {MetaPreview} and it's not defined there nor here then that meta will be considered incomplete
 */
type CreateMeta = {
	readonly ids: readonly string[]
	/**
	 * content type should be retrieved from the mime type
	 * Fetched from MetaPreview, must be defined there or here.
	 */
	readonly type?: ResourceType | string
	/**
	 * Fetched from MetaPreview, must be defined there or heree
	 */
	readonly name?: string
	/**
	 * Fetched from MetaPreview, must be defined there or here
	 */
	readonly poster?: string
	readonly description?: string
	readonly released?: Date
	readonly year?: number
	readonly background?: string
	readonly logo?: string
}

export default CreateMeta
