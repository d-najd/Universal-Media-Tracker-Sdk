/**
 * The raw payload of a storage entry.
 *
 * `string` for text; `Uint8Array` for binary (images, video chunks); object for JSON objects
 */
type StoredData = string | Uint8Array | object

export default StoredData
