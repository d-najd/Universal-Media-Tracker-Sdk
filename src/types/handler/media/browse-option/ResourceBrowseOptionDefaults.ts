type ResourceBrowseOptionDefaults =
	| "search" // type string
	| "skip" // type number (int), default 0
	| "genre" // type string[]
	| "pageSize" // type number (int), default 20, If plugin supports should smartly auto-fill if fetch too big or too small

export default ResourceBrowseOptionDefaults
