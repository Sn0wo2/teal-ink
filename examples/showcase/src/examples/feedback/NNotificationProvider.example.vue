<script lang="tsx">
import { NNotificationProvider } from "@teal-ink/vue"
import { defineComponent } from "vue"

import NotificationProviderActions from "./parts/NotificationProviderActions.vue"

export default defineComponent(() => {
	return () => (
		<NNotificationProvider max={3}>
			<NotificationProviderActions />
		</NNotificationProvider>
	)
})
</script>
