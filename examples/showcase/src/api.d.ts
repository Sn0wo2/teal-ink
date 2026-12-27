declare module "virtual:component-api" {
	const api: Record<string, { name: string; type: string; value: string }[]>
	export default api
}
