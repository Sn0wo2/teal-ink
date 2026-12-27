<script lang="tsx">
import { NCode } from "@teal-ink/vue"
import hljs from "highlight.js/lib/core"
import css from "highlight.js/lib/languages/css"
import javascript from "highlight.js/lib/languages/javascript"
import typescript from "highlight.js/lib/languages/typescript"
import xml from "highlight.js/lib/languages/xml"
import { defineComponent } from "vue"

hljs.registerLanguage("javascript", javascript)
hljs.registerLanguage("typescript", typescript)
hljs.registerLanguage("xml", xml)
hljs.registerLanguage("css", css)

export default defineComponent({
	name: "CodeBlock",
	props: {
		code: { type: String, required: true },
		language: { type: String, required: true },
		showLineNumbers: Boolean,
	},
	setup(props) {
		return () => <NCode {...props} hljs={hljs} />
	},
})
</script>
