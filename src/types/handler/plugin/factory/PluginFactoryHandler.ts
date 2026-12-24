import PublicHandler from "../../base/PublicHandler"
import CreatePluginFactoryHandler from "./CreatePluginFactoryHandler"
import PluginFactoryHandlerArgs from "./PluginFactoryHandlerArgs"
import PluginFactoryHandlerResponse from "./PluginFactoryHandlerResponse"

type PluginFactoryHandler = CreatePluginFactoryHandler &
	PublicHandler<PluginFactoryHandlerArgs, PluginFactoryHandlerResponse> & {}

export default PluginFactoryHandler
