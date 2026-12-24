import StorageOptions from "../StorageOptions"

type IdStorageOptions = StorageOptions & {
	/**
	 * The file extension used for newly created documents.
	 *
	 * @default "bin"
	 */
	fileExtension?: string
}

export default IdStorageOptions
