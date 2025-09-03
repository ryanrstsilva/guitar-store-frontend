import BaseApi from "./BaseApi";
import { Product } from "@/types/Product";

export class ProductApi extends BaseApi {
	private endpoint: string = `${this.baseUrl}api/v1/product`;

	async getAll(): Promise<Product[]> {
		return this.myFetch<Product[]>("GET", this.endpoint);
	}

	async getById(id: number): Promise<Product> {
		return this.myFetch<Product>("GET", `${this.endpoint}/${id}`);
	}

	async search(searchText: string): Promise<Product[]> {
		return this.myFetch<Product[]>(
			"GET",
			`${this.endpoint}/searchText/${searchText}`
		);
	}

	async createProduct(formData: FormData): Promise<Product> {
		return this.myFetch<Product>(
			"POST",
			`${this.baseUrl}api/v1/product`,
			formData,
			true // indica que é FormData
		);
	}

	// async create(product: Omit<Product, "id">): Promise<Product> {
	// 	return this.myFetch<Product>("POST", this.endpoint, product);
	// }

	// async update(product: Product): Promise<Product> {
	// 	return this.myFetch<Product>("PUT", this.endpoint, product);
	// }

	async create(product: Omit<Product, "id">): Promise<Product> {
		// Log dos dados antes do envio
		console.log("Dados sendo enviados:", {
			endpoint: this.endpoint,
			product: product,
		});

		// const formattedProduct = {
		//     ...product,
		//     price: Number(product.price),
		//     salePrice: product.salePrice ? Number(product.salePrice) : null,
		//     imageUrl: null // Garantindo que o campo não seja undefined
		// };

		console.log("Dados formatados:", product);

		return this.myFetch<Product>("POST", this.endpoint, product);
	}

	async update(product: Partial<Product>): Promise<Product> {
		return this.myFetch<Product>("PUT", this.endpoint, {
			...product,
			imageUrl: null,
		});
	}

	async delete(id: number): Promise<Product> {
		return this.myFetch<Product>("DELETE", `${this.endpoint}/${id}`);
	}
}

export const productApi = new ProductApi();
