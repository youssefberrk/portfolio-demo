import React from "react";
import { BentoGrid, BentoGridItem } from "./ui/bento-grid";
import { gridItems } from "@/data";
import { img } from "motion/react-client";

const Grid = () => {
	return (
		<section id="about">
			<BentoGrid>
				{gridItems.map(
					({
						id,
						title,
						description,
						className,
						img,
						imgClassName,
						spareImg,
					}) => (
						<BentoGridItem
							id={id}
							key={id}
							title={title}
							description={description}
							className={className}
							img={img}
							imgClassName={imgClassName}
							spareImg={spareImg} titleClassName={""}						/>
					)
				)}
			</BentoGrid>
		</section>
	);
};

export default Grid;
