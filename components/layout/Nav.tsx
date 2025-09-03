"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import cartIcon from "@/assets/icons/cart.png";
import { useCart } from "@/context/GlobalContext";

export default function Nav() {
	const navItems = [
		{ id: 1, title: "Home", link: "/" },
		{ id: 2, title: "Loja", link: "/shop" },
		{ id: 3, title: "Sobre", link: "/about" },
	];



	const pathName = usePathname();
	const { cart } = useCart();

	return (
		<div className="text-black flex justify-between items-center bg-trasparent p-4 absolute z-10 w-full 2xl:px-96 max-sm:fixed max-sm:bg-white max-sm:shadow-lg">
			<Link href={"/"}>
				<h1 className="uppercase font-bold">Guitar Store</h1>
			</Link>

			<div className="flex gap-10 max-sm:hidden">
				{navItems.map((item) => (
					<Link
						key={item.id}
						href={item.link}
						className={`cursor-pointer font-medium ${
							pathName == item.link && "active"
						}`}
					>
						{item.title}
					</Link>
				))}
			</div>

			<div className="flex items-center justify-center gap-4 max-sm:hidden">
				<button
					type="button"
					className="bg-black hover:bg-gray-200 hover:shadow-xl hover:text-black font-medium rounded-lg text-white px-2 py-0.5 transition-all duration-300"
				>
					Login
				</button>

				<Link href={"/cart"}>
					<div className="h-max hover:bg-gray-200 rounded-lg transition duration-300 p-2 cursor-pointer relative">
						{cart.length > 0 && (
							<div className="absolute -top-2 -right-2 bg-black text-white w-[20px] h-[20px] rounded-full flex items-center justify-center text-xs">
								{cart.length}
							</div>
						)}
						<Image src={cartIcon} alt="cart" className="w-auto h-[20px]" />
					</div>
				</Link>
			</div>
		</div>
	);
}
