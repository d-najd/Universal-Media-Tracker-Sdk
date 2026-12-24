import ResourceType from "../ResourceType"

/**
 * undefined fields will be fetched from MetaPreview
 * TODO the undefined fields will be defined always??? if the user already fetched catalog? showing Meta without name
 * and poster seems dumb, so perhaps force catalog first or return full full data? I.E create a separate type without undefined and this one with undefined so that
 * when user returns from MetaHandler he doesnt have to define everything but when developing for ui assume that the data exists?
 */
type Meta = {
	readonly ids: readonly string[]
	/**
	 * content type should be retrieved from the mime type
	 * Fetched from MetaPreview,
	 */
	readonly type?: ResourceType | string
	/**
	 * Fetched from MetaPreview
	 */
	readonly name?: string
	/**
	 * Fetched from MetaPreview
	 */
	readonly poster?: string
	readonly description?: string
	readonly released?: Date
	readonly year?: number
	readonly background?: string
	readonly logo?: string
}

export default Meta
