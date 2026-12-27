import { createI18n } from "vue-i18n"

import en from "./assets/i18n/en.json"
import zhCN from "./assets/i18n/zh-CN.json"

let requestedLocale = new URLSearchParams(location.search).get("lang")
try {
	requestedLocale ||= localStorage.getItem("teal-ink-locale")
} catch {}

export const i18n = createI18n({
	legacy: false,
	locale: (requestedLocale || navigator.language).toLowerCase().startsWith("en") ? "en" : "zh-CN",
	fallbackLocale: "zh-CN",
	messages: { "zh-CN": zhCN, en },
})
