import React from "react";
import wrap from "../assets/wrap.png";
import stickers from "../assets/stickers.png";
import graphic from "../assets/graphic.png";
import signage from "../assets/signage.png";
import decals from "../assets/decals.png";
import tarpmandaw from "../assets/tarpmandaw.png";


const GallerySection = () => {
	const rows = [
		[
			{ src: wrap, alt: "Vehicle Wraps", flex: "flex-[2.5]" },
			{ src: stickers, alt: "Stickers", flex: "flex-1" },
			{ src: graphic, alt: "Anime Prints", flex: "flex-1" },
		],
		[
			{ src: signage, alt: "Signage", flex: "flex-1" },
			{ src: decals, alt: "Car Decals", flex: "flex-[2.5]" },
			{ src: tarpmandaw, alt: "Signage", flex: "flex-1" },
		],
	];

	return (
		<div className="py-10 flex flex-col items-center">
			<div className="px-4 sm:px-[95px] space-y-4 w-full">
				{rows.map((row, rowIndex) => (
					<div key={rowIndex} className="flex flex-col sm:flex-row gap-4 w-full h-auto sm:h-[355px]" >
						{row.map((item, itmsIdx) => (
						<div key={itmsIdx} className={`${item.flex} rounded-xl overflow-hidden h-[200px] sm:h-auto`} style={item.bg ? { backgroundColor: item.bg } : {}}>
							{item.src && (
							<img src={item.src} alt={item.alt} className="w-full h-full object-cover"/>
							)}
						</div>
						))}
					</div>
				))}

			</div>

			<button className="bg-[#FDE31E] border text-black font-semibold px-8 py-4 rounded-lg hover:bg-yellow-400 transition mt-8">
				Get a Quotation Now!
			</button>
		</div>
	);
};

export default GallerySection;
