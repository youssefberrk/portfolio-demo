import Hero from "@/Components/Hero";
import { FloatingNav } from "@/Components/ui/floating-navbar";
import Grid from "@/Components/Grid";
import Image from "next/image";
import { FaHome } from "react-icons/fa";
import RecentProject from "@/Components/RecentProject";

export default function Home() {
	return (
		<main
			className="relative bg-black-100 flex
    justify-center items-center flex-col overflow-hidden mx-auto sm:px-10 px-5">
			<div className="max-w-7xl w-full">
				<FloatingNav
					navItems={[
						{
							name: "Home",
							link: "/",
							icon: (
								<FaHome className="h-4 w-4 text-neutral-500 dark:text-white" />
							),
						},
					]}
				/>
				<Hero />
				<Grid />
				<RecentProject />
			</div>
		</main>
	);
}
