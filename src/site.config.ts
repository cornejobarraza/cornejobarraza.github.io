import type { SiteConfig } from '@/types'

export const siteConfig: SiteConfig = {
	author: 'cornejobarraza',
	title: 'David Cornejo',
	description: "David's development portfolio",
	lang: 'en-US',
	ogLocale: 'en_US',
	date: {
		locale: 'en-US',
		options: {
			day: 'numeric',
			month: 'numeric',
			year: 'numeric'
		}
	}
}
