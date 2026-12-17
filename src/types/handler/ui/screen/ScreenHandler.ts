import PublicHandler from "../../base/PublicHandler"
import CreateScreenHandler from "./CreateScreenHandler"
import ScreenHandlerArgs from "./ScreenHandlerArgs"
import ScreenHandlerResponse from "./ScreenHandlerResponse"

type ScreenHandler = CreateScreenHandler &
	Omit<
		PublicHandler<ScreenHandlerArgs, ScreenHandlerResponse>,
		"callback"
	> & {}

export default ScreenHandler
