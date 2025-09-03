"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Product } from "@/types/Product";
import { productApi } from "@/services/api/ProductApi";

export default function EditProduct({ params }: { params: { productId: number } }) {
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productApi.getById(Number(params.productId))
      .then(setProduct)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [params.productId]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    try {
      const form = e.currentTarget;
      const updatedProduct = {
        id: Number(params.productId),
        title: form.title2.value,
        description: form.description.value,
        price: form.price.value,
        type: form.type.value,
        salePrice: form.salePrice.value ? form.salePrice.value : null,
        imageUrl: ""
      };

      await productApi.update(updatedProduct);
      router.push(`/shop/${params.productId}`);
    } catch (error) {
      console.error("Erro ao atualizar produto:", error);
      alert("Erro ao atualizar produto");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div>Carregando...</div>;
  if (!product) return <div>Produto não encontrado</div>;

  return (
    <div className="min-h-screen py-20 p-10 md:p-28 2xl:px-96 bg-[#fbfbfb] text-black">
      <div className="max-w-2xl mx-auto">
        <h1 className="font-bold text-4xl mb-8">Editar Produto</h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label htmlFor="title">Título</label>
            <input
              type="text"
              id="title"
              name="title"
              defaultValue={product.title}
              required
              className="border p-2 rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="description">Descrição</label>
            <textarea
              id="description"
              name="description"
              defaultValue={product.description}
              required
              rows={4}
              className="border p-2 rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="price">Preço</label>
            <input
              type="number"
              id="price"
              name="price"
              defaultValue={product.price}
              required
              step="0.01"
              className="border p-2 rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="type">Tipo</label>
            <input
              type="text"
              id="type"
              name="type"
              defaultValue={product.type}
              required
              className="border p-2 rounded-lg"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="salePrice">Preço Promocional</label>
            <input
              type="number"
              id="salePrice"
              name="salePrice"
              defaultValue={product.salePrice || ""}
              step="0.01"
              className="border p-2 rounded-lg"
            />
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="bg-black text-white px-6 py-2 rounded-lg hover:bg-gray-800"
            >
              {loading ? "Salvando..." : "Salvar"}
            </button>
            
            <button
              type="button"
              onClick={() => router.back()}
              className="bg-gray-200 text-black px-6 py-2 rounded-lg hover:bg-gray-300"
            >
              Cancelar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}