import { createI18n } from "vue-i18n"

import type en from "../public/i18n/en.json"

const messages = await Promise.all(
	["zh-CN", "en"].map(async (locale) => {
		const response = await fetch(`./i18n/${locale}.json`)
		if (!response.ok) throw new Error(response.statusText)
		return [locale, (await response.json()) as typeof en] as const
	}),
)

export const i18n = createI18n({
	legacy: false,
	locale: document.documentElement.lang,
	fallbackLocale: "zh-CN",
	messages: Object.fromEntries(messages),
})
