import TriState from "../../../TriState"
import ResourceBrowseOptionDefaults from "./ResourceBrowseOptionDefaults"

/**
 * Used when passing data to the handler, the option must first exist in {ResourceBrowseOption}
 */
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
