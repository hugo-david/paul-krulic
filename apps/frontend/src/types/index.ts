export type StrapiBaseTypeResponse<TResponse> = {
	data: TResponse[];
	meta: {
		pagination: {
			page: number;
			pageSize: number;
			pageCount: number;
			total: number;
		};
	};
};
