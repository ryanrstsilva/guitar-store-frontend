"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";

import mais from "@/assets/icons/icons8-mais-64.png";
import CardContainer from "@/components/layout/CardContainer";
import { productApi } from "@/services/api/ProductApi";

export default function Shop() {
	const router = useRouter();
	const [productsCount, setProductsCount] = useState(0);

	useEffect(() => {
		// Busca todos os produtos para obter o tamanho
		productApi
			.getAll()
			.then((products) => setProductsCount(products.length))
			.catch((error) => {
				console.error("Erro ao buscar produtos:", error);
				setProductsCount(0);
			});
	}, []);

	return (
		<div className="min-h-screen py-20 p-10 md:p-28 2xl:px-96 bg-[#fbfbfb] text-black flex flex-col gap-10">
			<div className="flex flex-row justify-between items-center">
				<h1 className="font-bold text-4xl">Produtos</h1>
				<button
					type="button"
					className="flex items-center bg-white text-black px-4 py-1 rounded-lg hover:bg-gray-100 transition-colors border-2"
					onClick={() => router.push("/shop/new")}
				>
					<p>Adicionar produto</p>{" "}
					<Image src={mais} alt="Adicionar produto" className="max-h-24" />
				</button>
			</div>

			<CardContainer size={productsCount} hasTitle={false} />
		</div>
	);
}
