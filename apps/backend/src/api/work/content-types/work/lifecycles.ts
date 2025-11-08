export default {
	async beforeCreate(event: any) {
		const { data } = event.params;

		if ("isPinned" in data && data.isPinned === true) {
			data.pinnedAt = new Date();
		}
	},

	async beforeUpdate(event: any) {
		const { data } = event.params;

		if ("isPinned" in data && data.isPinned === true) {
			data.pinnedAt = new Date();
		}
	},
};
