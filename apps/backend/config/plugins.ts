export default () => ({
	upload: {
		config: {
			sizeLimit: 2 * 1024 * 1024, // 2 MB
			breakpoints: {
				xlarge: 1920,
				large: 1000,
				medium: 750,
				small: 500,
				xsmall: 64,
			},
		},
	},
});
