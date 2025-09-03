"use client";

import { staticData } from "@/constants/products";
import Image from "next/image";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { productApi } from "@/services/api/ProductApi";

import { useCart } from "@/context/GlobalContext";

export default function GuitarDetails({ prodId }: { prodId: number }) {
	const router = useRouter();
	const gui = staticData.find((product) => product.id === Number(prodId));
	const { cart, addItem, removeItem } = useCart();

	useEffect(() => {
		if (!gui) {
			router.push("/");
		}
	}, [gui, router]);

	if (!gui) {
		return null;
	}

	const handleDelete = async () => {
		try {
			if (window.confirm("Tem certeza que deseja excluir este produto?")) {
				await productApi.delete(Number(prodId));
				router.push("/shop");
			}
		} catch (error) {
			console.error("Erro ao excluir produto:", error);
			alert("Erro ao excluir produto");
		}
	};

	const handleEdit = () => {
		router.push(`/shop/${prodId}/edit`);
	};

	const handleAddToCart = (e: React.MouseEvent) => {
		e.stopPropagation();
		addItem({ ...gui, quantity: 1 });
	};

	const handleRemoveFromCart = (e: React.MouseEvent) => {
		e.stopPropagation();
		removeItem(gui.id);
	};

	const checkCart = () => {
		let flag = false;

		cart.forEach((item) => {
			if (item.id == prodId) flag = true;
		});

		return flag;
	};

	return (
		<div className="max-w-6xl mx-auto px-4 py-8">
			<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
				{/* Imagem do Produto */}
				<div className="flex justify-center items-center">
					{gui && gui.img && (
						<Image
							src={gui.img}
							alt={gui.title}
							className="w-full h-auto object-contain max-h-[500px]"
						/>
					)}
				</div>

				{/* Detalhes do Produto */}
				<div className="flex flex-col gap-4">
					<h1 className="text-2xl font-bold">{gui.title}</h1>
					<p className="text-sm text-gray-600">{gui.type}</p>
					<p className="text-gray-700 leading-relaxed">{gui.description}</p>

					{/* Preços */}
					<div className="flex flex-col gap-2">
						{gui.salePrice && (
							<div className="flex items-center gap-2">
								<span className="text-red-500 line-through text-lg font-semibold">
									${gui.salePrice}
								</span>
								<span className="text-gray-600 text-sm">(Preço Original)</span>
							</div>
						)}
						<span className="text-3xl font-semibold text-green-600">
							${gui.price}
						</span>
					</div>

					{/* Botão "Adicionar ao Carrinho" */}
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

					<div className="flex flex-col gap-4">
						<button
							onClick={handleEdit}
							className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
						>
							Editar
						</button>

						<button
							onClick={handleDelete}
							className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700"
						>
							Excluir
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
