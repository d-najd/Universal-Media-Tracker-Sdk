import TriState from "../../../TriState"
import ResourceBrowseOptionDefaults from "./ResourceBrowseOptionDefaults"

type ResourceBrowseOptionArgs = {
	readonly name: ResourceBrowseOptionDefaults | string
	/**
	 * @see ResourceExtra
	 */
	readonly input:
		| string
		| number
		| readonly string[]
		| ("asc" | "desc")
		| TriState
		| readonly TriState[]
}

export default ResourceBrowseOptionArgs
