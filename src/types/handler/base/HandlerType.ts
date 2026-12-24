export const HandlerType = {
	Catalog: "catalog",
	Meta: "meta",
	PluginSource: "plugin-source",
	PluginFactory: "plugin-factory",
	UiScreen: "ui-screen",
	Decorator: "decorator",
} as const

export type HandlerType = (typeof HandlerType)[keyof typeof HandlerType]
