<script lang="tsx">
import { NDialogProvider } from "@teal-ink/vue"
import { defineComponent } from "vue"

import DialogProviderActions from "./parts/DialogProviderActions.vue"

export default defineComponent(() => {
	return () => (
		<NDialogProvider>
			<DialogProviderActions />
		</NDialogProvider>
	)
})
</script>
