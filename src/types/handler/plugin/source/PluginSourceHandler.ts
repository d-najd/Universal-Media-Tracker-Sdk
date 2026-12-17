import PluginSourceHandlerResponse from "./PluginSourceHandlerResponse"
import PluginSourceHandlerArgs from "./PluginSourceHandlerArgs"
import PublicHandler from "../../base/PublicHandler"
import CreatePluginSourceHandler from "./CreatePluginSourceHandler"

type PluginSourceHandler = CreatePluginSourceHandler &
	PublicHandler<PluginSourceHandlerArgs, PluginSourceHandlerResponse> & {}

export default PluginSourceHandler
