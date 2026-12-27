import { createI18n } from "vue-i18n"

import en from "./assets/i18n/en.json"
import zhCN from "./assets/i18n/zh-CN.json"

export const i18n = createI18n({
	legacy: false,
	locale: document.documentElement.lang,
	fallbackLocale: "zh-CN",
	messages: { "zh-CN": zhCN, en },
})
