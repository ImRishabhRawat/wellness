import Outlined from "@/components/outlined";
import Image from "next/image";
import React from "react";

const About = () => {
	return (
		<section className="w-full min-h-screen py-16">
			<div className="container mx-auto flex flex-col md:flex-row items-center gap-8">
				{/* Left Side: Images */}
				<div className="w-full md:w-2/5 flex flex-col gap-6 relative">
					<div className="absolute left-[20%] -rotate-45 w-1/2 h-96 rounded-lg overflow-hidden shadow-lg blur-2xl">
						<Image
							src="/nature.jpg"
							alt="Nature Portrait"
							layout="fill"
							objectFit="cover"
						/>
					</div>
					<div className="absolute left-[20%] -rotate-12 w-1/2 h-96 rounded-lg overflow-hidden shadow-lg blur-sm">
						<Image
							src="/nature.jpg"
							alt="Nature Portrait"
							layout="fill"
							objectFit="cover"
						/>
					</div>

					<div className="relative  mx-auto w-1/2 h-96 rounded-lg overflow-hidden shadow-lg">
						<Image
							src="/nature.jpg"
							alt="Nature Portrait"
							layout="fill"
							objectFit="cover"
						/>
					</div>

					<div className="relative w-1/2 mx-auto h-14 rounded-lg overflow-hidden shadow-lg">
						<Image
							src="/nature.jpg"
							alt="Nature Landscape"
							layout="fill"
							objectFit="cover"
						/>
					</div>
				</div>
				{/* Right Side: Text and CTA */}
				<div className="w-full md:w-3/5 flex flex-col items-start gap-6 p-4">
					<h2 className="text-2xl md:text-4xl font-[400] text-amber-200">
						Expand your <em className="italic font-[500]">Knowledge</em>,
						connect with a thriving community, and create a{" "}
						<em className="italic font-[500] xl:ml-52">personalized</em> network
						thats right for you.
					</h2>
					<button className="px-6 py-2 bg-amber-300 text-black rounded-full font-medium hover:bg-white   transition relative xl:bottom-25">
						Join Community
					</button>
					<div className="relative xl:top-24 xl:left-[60%]">
						<Outlined title="Take your Health & Wellness to another level" />
					</div>
				</div>
			</div>
		</section>
	);
};

export default About;
