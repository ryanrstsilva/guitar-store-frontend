"use client";

import { useEffect } from "react";
import { motion, stagger, useAnimate } from "motion/react";
import { mergeClasses } from "@/utils/mergeClasses";

export const TextRevealEffect = ({
	text,
	className,
	delay,
}: {
	text: string;
	className?: string;
	delay: number;
}) => {
	const [scope, animate] = useAnimate();
	const textArray = text.split(" ");
	useEffect(() => {
		animate(
			"span",
			{
				opacity: 1,
			},
			{
				duration: 2,
				delay: stagger(delay),
			}
		);
	}, [animate, delay]);

	const renderText = () => {
		return (
			<motion.div ref={scope}>
				{textArray.map((word, idx) => {
					return (
						<motion.span key={word + idx} className="opacity-0">
							{word}{" "}
						</motion.span>
					);
				})}
			</motion.div>
		);
	};

	return (
		<div className={mergeClasses("font-bold", className)}>
			<div className="">
				<div className="text-black leading-snug tracking-wide">
					{renderText()}
				</div>
			</div>
		</div>
	);
};
