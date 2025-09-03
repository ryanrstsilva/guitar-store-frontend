export interface Product {
	id: number;
	title: string;
	description: string;
	price: string;
	type: string;
	salePrice?: string | null;
	imageUrl: string;
}
