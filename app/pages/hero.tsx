import Image from 'next/image';
import React from 'react'

const Hero = () => {
  return (
		<div className="w-full min-h-screen bg-[url('/heroBg.jpg')] bg-cover bg-center pt-32 rounded-b-4xl">
			<div className="w-full">
				{/* Heading Section */}
				<h1
					className="text-white font-medium text-center 
                     text-[2.8rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] xl:text-[11rem]
                     leading-[3.5rem] sm:leading-[5rem] md:leading-[8rem] lg:leading-[9rem] xl:leading-[12rem]">
					<em>Wellness</em> & <br />
					<span
						className="block text-white font-[600] 
                           text-[3.6rem] sm:text-[6.5rem] md:text-[8rem] lg:text-[10.5rem] xl:text-[14rem]">
						meditation
					</span>
				</h1>
				<div className="flex items-center ml-[9vw] mt-4">
					<p className="uppercase text-xs md:text-sm text-white font-[600] whitespace-nowrap">
						see the productivity with your own eyes
					</p>
					<div className="flex-1 border-t-2 border-white ml-2 mr-12"></div>
				</div>
				{/* Bottom Section */}
				<div className="bot mt-42 md:mt-16 px-4 py-4 ">
					<div className="flex flex-col  md:flex-row items-center  gap-8">
						{/* Left: 5 Buttons (Stacked: 3 on top, 2 below) */}
						<div className="flex flex-col gap-4 relative md:top-20">
							<div className="flex gap-4">
								<button className="flex items-center justify-between gap-2 px-2 py-2 rounded-full border border-white text-white hover:bg-white hover:text-black transition-colors">
									<span className="text-sm font-[400]">Meditation</span>
									<span className="text-xs font-black py-1 px-2 rounded-full text-white">
										<Image
											src="/star.svg"
											alt="star"
											width={16}
											height={16}
											className="w-4 h-4"
										/>
									</span>
								</button>
								<button className="flex items-center justify-between gap-2 px-2 py-2 rounded-full border border-white text-white hover:bg-white hover:text-black transition-colors">
									<span className="text-sm font-[400]">AI</span>
									<span className="text-xs font-black py-1 px-2 rounded-full text-white">
										<Image
											src="/star.svg"
											alt="star"
											width={16}
											height={16}
											className="w-4 h-4"
										/>
									</span>
								</button>
								<button className="flex items-center justify-between gap-2 px-2 py-2 rounded-full border border-white text-white hover:bg-white hover:text-black transition-colors">
									<span className="text-sm font-[400]">Blogs</span>
									<span className="text-xs font-black py-1 px-2 rounded-full text-white">
										<Image
											src="/star.svg"
											alt="star"
											width={16}
											height={16}
											className="w-4 h-4"
										/>
									</span>
								</button>
							</div>
							<div className="flex gap-4">
								<button className="flex items-center justify-between gap-2 px-2 py-2 rounded-full border border-white text-white hover:bg-white hover:text-black transition-colors">
									<span className="text-sm font-[400]">
										Daily Mind & Health Wellness
									</span>
									<span className="text-xs font-black py-1 px-2 rounded-full text-white">
										<Image
											src="/star.svg"
											alt="star"
											width={16}
											height={16}
											className="w-4 h-4"
										/>
									</span>
								</button>
								<button className="flex items-center justify-between gap-2 px-2 py-2 rounded-full border border-white text-white hover:bg-white hover:text-black transition-colors">
									<span className="text-sm font-[400]">Discover Products</span>
									<span className="text-xs font-black py-1 px-2 rounded-full text-white">
										<Image
											src="/star.svg"
											alt="star"
											width={16}
											height={16}
											className="w-4 h-4"
										/>
									</span>
								</button>
							</div>
						</div>
						{/* Center: Description */}
						<div className="text-white text-center max-w-xl">
							<p className="text-sm md:text-base capitalize">
								take your time and productivity so you can see where you are
								spending your time and make adjustments as needed
							</p>
						</div>
						{/* Right: Social Icons */}
						<div className="flex flex-col items-center gap-2 relative md:top-20 left-20">
							<div className="flex gap-2">
								{/* Social icons (using inline SVGs, adjust as needed) */}
								<svg
									xmlns="http://www.w3.org/2000/svg"
									fill="currentColor"
									viewBox="0 0 24 24"
									className="w-6 h-6 text-white">
									<path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17.93c-2.83.48-5.54-1.29-6.03-4.12-.09-.59.35-1.14.96-1.14.59 0 1.14.55 1.14 1.14.46 2.12 2.52 3.21 4.59 2.74 2.07-.47 3.27-2.53 2.81-4.65-.32-1.48-1.56-2.64-3.03-3.03-1.73-.47-3.54.22-4.39 1.48-.29.39-.29.91 0 1.3.85 1.26 2.66 1.95 4.39 1.48 1.48-.4 2.71-1.56 3.03-3.03.46-2.12-1.74-4.18-3.81-4.65z" />
								</svg>
								<svg
									xmlns="http://www.w3.org/2000/svg"
									fill="currentColor"
									viewBox="0 0 24 24"
									className="w-6 h-6 text-white">
									<path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm-2 14H7v-2h10v2zm0-4H7V7h10v6z" />
								</svg>
							</div>
							<div className=" capitalize text-white text-xs">
								Follow us on social platforms
							</div>
						</div>
					</div>
					{/* Row with 2 SVG circles below */}
					<div className="flex justify-center gap-4  mt-8">
						<Image
							src="/logo.svg"
							alt="star"
							width={16}
							height={16}
							className="w-12 h-12"
						/>
						<Image
							src="/star.svg"
							alt="star"
							width={16}
							height={16}
							className="w-12 h-12"
						/>
					</div>
				</div>
			</div>
		</div>
	);
}

export default Hero
