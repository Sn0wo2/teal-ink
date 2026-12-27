<script lang="tsx">
import { NLoadingBarProvider } from "@teal-ink/vue"
import { defineComponent } from "vue"

import LoadingBarProviderActions from "./parts/LoadingBarProviderActions.vue"

export default defineComponent(() => {
	return () => (
		<NLoadingBarProvider>
			<LoadingBarProviderActions />
		</NLoadingBarProvider>
	)
})
</script>
