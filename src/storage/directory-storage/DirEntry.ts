type DirEntry = {
	// TODO is this really needed? perhaps a small util instead of returning a seperate type?
	name: string
	path: string
	type: "file" | "directory"
}

export default DirEntry
