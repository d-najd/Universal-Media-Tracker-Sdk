import BaseHandler from "../../base/BaseHandler"
import ScreenHandlerArgs from "./ScreenHandlerArgs"
import ScreenHandlerResponse from "./ScreenHandlerResponse"

type CreateScreenHandler = Omit<
	BaseHandler<ScreenHandlerArgs, ScreenHandlerResponse>,
	"callback"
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
