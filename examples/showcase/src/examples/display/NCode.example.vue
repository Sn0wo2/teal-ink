<script lang="tsx">
import { NCode } from "@teal-ink/vue"
import hljs from "highlight.js/lib/core"
import typescript from "highlight.js/lib/languages/typescript"
import { defineComponent } from "vue"
hljs.registerLanguage("typescript", typescript)

export default defineComponent(() => {
	const code = `const wordsPerMinute = 250

export function readingTime(words: number) {
  return Math.max(1, Math.ceil(words / wordsPerMinute))
}

readingTime(4820) // 20`
	return () => <NCode hljs={hljs} code={code} language="typescript" showLineNumbers style="overflow: auto" />
})
</script>
