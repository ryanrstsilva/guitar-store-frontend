"use client";

import Image, { StaticImageData } from "next/image";

import { useCart } from "@/context/GlobalContext";

export default function ProductCard({
	product,
}: {
	product: {
		id: number;
		title: string;
		description: string;
		price: string;
		salePrice: string | null;
		img: StaticImageData;
	};
}) {
	const shortenedTitle = product.title.split(" ").slice(0, 7).join(" ");

	const shortenedDesc =
		product.description.split(" ").slice(0, 7).join(" ") + "...";

	const { cart, addItem, removeItem } = useCart();

	const handleAddToCart = (e: React.MouseEvent) => {
		e.stopPropagation();
		addItem({ ...product, quantity: 1 });
	};

	const handleRemoveFromCart = (e: React.MouseEvent) => {
		e.stopPropagation();
		removeItem(product.id);
	};

	const checkCart = () => {
		let flag = false;

		cart.forEach((item) => {
			if (item.id == product.id) flag = true;
		});

		return flag;
	};

	return (
		<div className="cursor-pointer bg-white rounded-lg w-auto max-w-[300px] max-sm:max-w-full min-w-[300px] max-sm:min-w-full min-h-[500px] shadow-xl border border-gray-100 p-4 flex flex-col gap-1">
			{product.img && (
				<Image
					src={product.img}
					priority={true}
					alt="Product"
					className="w-full h-full mb-2"
				/>
			)}

			<div className="w-full flex flex-col gap-1">
				<h2 className="font-bold text-right text-sm min-h-[40px]">
					{shortenedTitle}
				</h2>
				<p className="text-right font-medium justify-end gap-2 flex">
					<span className="text-red-500 line-through">
						{product.salePrice !== null &&
							`${parseFloat(product.salePrice).toLocaleString("pt-BR", {
								style: "currency",
								currency: "BRL",
							})}`}
					</span>
					<span>
						{parseFloat(product.price).toLocaleString("pt-BR", {
							style: "currency",
							currency: "BRL",
						})}
					</span>
				</p>
				<p className="text-sm font-medium min-h-[40px] max-h-[40px] overflow-hidden">
					{shortenedDesc}
				</p>
			</div>

			{checkCart() ? (
				<button
					type="button"
					className="font-semibold transition-all duration-300 bg-red-500 text-white p-2 rounde-lg w-full mt-4 hover:shadow-xl hover:bg-gray-200 hover:text-black"
					onClick={handleRemoveFromCart}
				>
					Remover do carrinho
				</button>
			) : (
				<button
					type="button"
					className="font-semibold transition-all duration-300 bg-black text-white p-2 rounded-lg w-full mt-4 hover:shadow-xl hover:bg-gray-200 hover:text-black"
					onClick={handleAddToCart}
				>
					Adicionar ao carrinho
				</button>
			)}
		</div>
	);
}
