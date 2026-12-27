/**
 * The physical medium used to persist data.
 *
 * TODO In the future | string can be added so user can define their own perhaps? and change this to the enum like type then? Needs some thought
 */
type StorageBackend = "memory" | "indexeddb" | "disk"

export default StorageBackend
