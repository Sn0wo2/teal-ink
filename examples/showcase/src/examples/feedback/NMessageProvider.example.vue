<script lang="tsx">
import { NMessageProvider } from "@teal-ink/vue"
import { defineComponent } from "vue"

import MessageProviderActions from "./parts/MessageProviderActions.vue"

export default defineComponent(() => {
	return () => (
		<NMessageProvider max={3} keepAliveOnHover>
			<MessageProviderActions />
		</NMessageProvider>
	)
})
</script>
