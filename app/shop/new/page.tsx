"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { productApi } from "@/services/api/ProductApi";

export default function NewProduct() {
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	// const [image, setImage] = useState<File | null>(null);

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setLoading(true);

		try {
			const form = e.currentTarget;

			// Validações básicas
			const price = parseFloat(form.price.value);
			const salePrice = form.salePrice.value
				? parseFloat(form.salePrice.value)
				: null;

			if (isNaN(price) || price <= 0) {
				throw new Error("Preço inválido");
			}

			if (salePrice !== null && (isNaN(salePrice) || salePrice <= 0)) {
				throw new Error("Preço promocional inválido");
			}

			const productData = {
				title: form.title2.value.trim(),
				description: form.description.value.trim(),
				price: form.price.value.trim(),
				type: form.type.value.trim(),
				salePrice: form.salePrice.value.trim(),
				imageUrl: "",
			};

			console.log("Dados do produto antes do envio:", productData);

			await productApi.create(productData);
			router.push("/shop");
			router.refresh();
		} catch (error) {
			console.error("Erro completo:", error);
			alert(error instanceof Error ? error.message : "Erro ao criar produto");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen py-20 p-10 md:p-28 2xl:px-96 bg-[#fbfbfb] text-black">
			<div className="max-w-2xl mx-auto">
				<h1 className="font-bold text-4xl mb-8">Novo Produto</h1>

				<form onSubmit={handleSubmit} className="flex flex-col gap-6">
					<div className="flex flex-col gap-2">
						<label htmlFor="title2" className="font-medium">
							Título
						</label>
						<input
							type="text"
							id="title2"
							name="title2"
							required
							className="border p-2 rounded-lg"
						/>
					</div>

					<div className="flex flex-col gap-2">
						<label htmlFor="description" className="font-medium">
							Descrição
						</label>
						<textarea
							id="description"
							name="description"
							required
							rows={4}
							className="border p-2 rounded-lg"
						/>
					</div>

					<div className="flex flex-col gap-2">
						<label htmlFor="type" className="font-medium">
							Tipo
						</label>
						<textarea
							id="type"
							name="type"
							required
							rows={4}
							className="border p-2 rounded-lg"
						/>
					</div>

					<div className="flex flex-col gap-2">
						<label htmlFor="price" className="font-medium">
							Preço
						</label>
						<input
							type="text"
							id="price"
							name="price"
							required
							className="border p-2 rounded-lg"
						/>
					</div>

					<div className="flex flex-col gap-2">
						<label htmlFor="salePrice" className="font-medium">
							Preço Promocional
						</label>
						<input
							type="text"
							id="salePrice"
							name="salePrice"
							className="border p-2 rounded-lg"
						/>
					</div>

					{/* <div className="flex flex-col gap-2">
						<label htmlFor="image" className="font-medium">
							Imagem
						</label>
						<input
							type="file"
							id="image"
							accept="image/*"
							required
							onChange={(e) => setImage(e.target.files?.[0] || null)}
							className="border p-2 rounded-lg"
						/>
					</div> */}

					<div className="flex gap-4 mt-4">
						<button
							type="button"
							onClick={() => router.back()}
							className="px-4 py-2 border rounded-lg hover:bg-gray-100"
						>
							Cancelar
						</button>
						<button
							type="submit"
							disabled={loading}
							className="px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:bg-gray-400"
						>
							{loading ? "Salvando..." : "Salvar"}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
