import { HTTPError } from "ky";
import { NextResponse } from "next/server";
import { getApiServer } from "@/src/libs/api-server";
import type { CreateContactMessageResponse } from "@/src/types/contact-messages";

export async function POST(request: Request) {
	try {
		const body = await request.json();
		const api = await getApiServer();

		const data = await api
			.post("contact-messages", { json: body })
			.json<CreateContactMessageResponse>();

		return NextResponse.json(data);
	} catch (error) {
		if (error instanceof HTTPError) {
			return NextResponse.json(
				{ error: error.message },
				{ status: error.response.status },
			);
		} else {
			return NextResponse.json(
				{ error: "Internal Server Error" },
				{ status: 500 },
			);
		}
	}
}
