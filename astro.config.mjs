import { defineConfig } from 'astro/config'
import tailwind from '@astrojs/tailwind'
import sitemap from '@astrojs/sitemap'
import icon from 'astro-icon'

export default defineConfig({
	site: 'https://cornejobarraza.dev',
	integrations: [
		tailwind({
			applyBaseStyles: false
		}),
		sitemap(),
		icon()
	],
	prefetch: true
})
