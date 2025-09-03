import ProductDetails from "@/components/ui/ProductDetails";

export default function page({ params }: { params: { productId: number } }) {
	const { productId } = params;

	return (
		<div className="min-h-screen bg-[#fbfbfb] py-10 p-5 text-black pt-24">
			<ProductDetails prodId={productId} />
		</div>
	);
}
