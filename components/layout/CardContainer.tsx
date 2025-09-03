"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { productApi } from "@/services/api/ProductApi";
import { Product } from "@/types/Product";
// import { staticData } from "@/constants/products";
import ProductCard from "../ui/ProductCard";

export default function CardContainer({
	size,
	hasTitle,
}: {
	size: number;
	hasTitle: boolean;
}) {
	const router = useRouter();
	const [products, setProducts] = useState<Product[]>([]);

	useEffect(() => {
		productApi.getAll()
				.then((data) => setProducts(data))
				.catch((error) => console.error("Erro ao buscar produtos:", error));
}, []);

	const handleClick = (id: number) => {
		router.push(`/shop/${id}`);
	};

	const handleProductPageLinkClick = () => {
		router.push("/shop");
	};

	const containerCards = products.slice(0, size);

	return (
		<>
			{hasTitle ? (
				<div className="md:p-28 py-10 p-5 sm:p-10 flex flex-col relative max-w-[1500px] w-full lg:m-auto">
					<div className="flex justify-between">
						<h1 className="font-bold text-2xl">Popular</h1>
						<div className="flex-end mb-10 text-center">
							<button
								type="button"
								className="text-center bg-black text-white rounded-lg py-2 px-4 font-medium shadow-lg hover:bg-gray-200 hover:text-black hover:shadow-xl"
								onClick={handleProductPageLinkClick}
							>
								See More
							</button>
						</div>
					</div>
	
					<div className="flex gap-10 flex-wrap justify-center items-center w-full">
						{containerCards.map((product) => (
							<div key={product.id} onClick={() => handleClick(product.id)}>
								<ProductCard key={product.id} product={product}></ProductCard>
							</div>
						))}
					</div>
				</div>
			) : (
				<div className="flex gap-10 flex-wrap justify-center items-center w-full">
					{containerCards.map((product) => (
						<div key={product.id} onClick={() => handleClick(product.id)}>
							<ProductCard key={product.id} product={product}></ProductCard>
						</div>
					))}
				</div>
			)}
		</>
	);
}
