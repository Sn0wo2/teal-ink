<script lang="tsx">
import { NModalProvider } from "@teal-ink/vue"
import { defineComponent } from "vue"

import ModalProviderActions from "./parts/ModalProviderActions.vue"

export default defineComponent(() => {
	return () => (
		<NModalProvider>
			<ModalProviderActions />
		</NModalProvider>
	)
})
</script>
