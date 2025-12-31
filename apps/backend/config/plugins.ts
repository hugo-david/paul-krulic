export default () => ({
	upload: {
		config: {
			sizeLimit: 5 * 1024 * 1024, // 5 MB
			breakpoints: {
				xlarge: 1920,
				large: 1000,
				medium: 750,
				small: 500,
				xsmall: 64,
			},
		},
	},

	"webp-converter": {
		enabled: true,
		config: {
			mimeTypes: ["image/png", "image/jpeg", "image/jpg"],
			options: {
				// WebP options: https://sharp.pixelplumbing.com/api-output#webp
			},
		},
	},
});
