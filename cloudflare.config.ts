import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "lametric-octopus",
		compatibilityDate: "2025-01-24",
		compatibilityFlags: [
			"nodejs_compat",
		],
		entrypoint: "src/index.ts",
		observability: {
			enabled: true,
		},
	},
});
