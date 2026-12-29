// Constants & Variables
export const TOOLS_PAGE_PATH = "/tools" as const;



export function getToolPath(toolId: string) {
	return `${TOOLS_PAGE_PATH}/${toolId}` as const;
}

export function getToolImagePath(toolId: string) {
	return `${TOOLS_PAGE_PATH}/${toolId}/image.png` as const;
}