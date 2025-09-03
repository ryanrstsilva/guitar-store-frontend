import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import { MyContextProvider } from "@/context/GlobalContext";

const inter = Inter({
	variable: "--font-inter-sans",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Guitar Store",
	description: "Created with create next app",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<MyContextProvider>
			<html lang="pt-br">
				<body className={`${inter.variable} antialiased font-[family-name:var(--font-inter-sans)]`}>
					<Nav />
					{children}
					<Footer />
				</body>
			</html>
		</MyContextProvider>
	);
}
