import BaseHandler from "../../base/BaseHandler"
import ScreenHandlerArgs from "./ScreenHandlerArgs"
import ScreenHandlerResponse from "./ScreenHandlerResponse"

type CreateScreenHandler = BaseHandler<
	ScreenHandlerArgs,
	ScreenHandlerResponse
> & {
	/**
	 * /library/:id
	 */
	readonly pattern: string

	/**
	 * Necessary since react forces callback to be non-sync
	 */
	readonly callback: (args: ScreenHandlerArgs) => ScreenHandlerResponse
}

export default CreateScreenHandler
