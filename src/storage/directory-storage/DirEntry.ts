// Better to have this than force users to determine whether something is path by themselves imo, makes usage easier to
type DirEntry = {
	name: string
	path: string
	type: "file" | "directory"
}

export default DirEntry
