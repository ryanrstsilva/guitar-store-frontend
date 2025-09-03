// services/api/BaseApi.ts
export default abstract class BaseApi {
	protected baseUrl: string = "http://localhost:8080/";

	protected async myFetch<T>(
		method: string,
		url: string,
		body?: any,
		isFormData?: boolean
	): Promise<T> {
		try {
			const headers: HeadersInit = isFormData
				? {}
				: { "Content-Type": "application/json" };

			console.log("Request details:", {
				method,
				url,
				headers,
				body,
			});

			const response = await fetch(url, {
				method,
				mode: "cors",
				credentials: "include",
				headers,
				body: isFormData ? body : body ? JSON.stringify(body) : undefined,
			});

			if (!response.ok) {
				const errorText = await response.text();
				console.error("Response error:", {
					status: response.status,
					statusText: response.statusText,
					body: errorText,
				});
				throw new Error(
					`HTTP error! status: ${response.status}, message: ${errorText}`
				);
			}

			const data = await response.json();
			return data as T;
		} catch (error) {
			console.error("API Error details:", error);
			throw error;
		}
	}
}
