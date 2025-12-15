import { cn } from "@/lib/utils";
import { Spotlight } from "./ui/spotlight";
import React from "react";

const Hero = () => {
	return (
		<div className="pb-20 pt-36 h-screen w-full relative">
			{" "}
			{/* Added h-screen w-full relative */}
			{/**
			 *  UI: Spotlights
			 */}
			<div>
				<Spotlight
					className="-top-40 -left-10 md:-left-32 md:-top-20 h-screen"
					fill="white"
				/>
				<Spotlight
					className="h-[80vh] w-[50vw] top-10 left-full"
					fill="purple"
				/>
				<Spotlight className="left-80 top-28 h-[80vh] w-[50vw]" fill="blue" />
			</div>
			{/**
			 *  UI: grid
			 */}
			<div
				className="h-screen w-full dark:bg-black-100 bg-white dark:bg-grid-white/[0.03] bg-grid-black-100/[0.2]
       absolute top-0 left-0 flex items-center justify-center">
				{/* Radial gradient for the container to give a faded look */}
				<div
					className="absolute pointer-events-none inset-0 flex items-center justify-center dark:bg-black-100
         bg-white [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]"
				/>
			</div>
			{/* Add your content here with relative z-index so it appears above the background */}
			<div className="relative z-10 flex justify-center items-center h-full">
				<h1 className="text-4xl md:text-7xl font-bold text-center text-white">
					Your Content Here
				</h1>
			</div>
		</div>
	);
};

export default Hero;
