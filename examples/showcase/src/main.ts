import { createApp } from "vue"

import App from "./App.vue"
import { i18n } from "./i18n"
import "@fontsource-variable/noto-sans-sc"
import "@fontsource-variable/noto-serif-sc"
import "@fontsource-variable/noto-sans-mono"

createApp(App).use(i18n).mount("#app")

delete document.documentElement.dataset["boot"]
const opening = document.getElementById("opening")
if (opening) {
	opening.style.pointerEvents = "none"
	if (matchMedia("(prefers-reduced-motion: reduce)").matches) opening.remove()
	else opening.animate({ opacity: 0 }, { duration: 160, easing: "ease-out" }).onfinish = () => opening.remove()
}
