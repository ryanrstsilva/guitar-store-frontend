import CardContainer from "@/components/layout/CardContainer";
import Hero from "@/components/pages/home/Hero";

export default function Home() {
	return (
		<>
			<Hero />
			<CardContainer size={3} hasTitle={true} />
		</>
	);
}
