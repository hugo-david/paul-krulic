import type { Event } from "@strapi/database/dist/lifecycles";

export default {
	async beforeCreate(event: Event) {
		const { data } = event.params;

		if ("isPinned" in data && data.isPinned === true) {
			data.pinnedAt = new Date();
		}
	},

	async beforeUpdate(event: Event) {
		const { data } = event.params;

		if ("isPinned" in data && data.isPinned === true) {
			data.pinnedAt = new Date();
		}
	},
};
