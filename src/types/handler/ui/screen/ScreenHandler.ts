import PublicHandler from "../../base/PublicHandler"
import CreateScreenHandler from "./CreateScreenHandler"
import ScreenHandlerArgs from "./ScreenHandlerArgs"
import ScreenHandlerResponse from "./ScreenHandlerResponse"

type ScreenHandler = CreateScreenHandler &
	PublicHandler<ScreenHandlerArgs, ScreenHandlerResponse> & {
		/**
		 * Necessary since react forces callback to be non-sync
		 */
		readonly callback: (args: ScreenHandlerArgs) => ScreenHandlerResponse
	}

export default ScreenHandler
