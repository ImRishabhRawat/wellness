"use client"; // Marks this component as a Client Component

import React, { useState } from "react";
import Outlined from "./outlined";
import Image from "next/image";

const Navbar = () => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);

	return (
		<>
			<nav className="w-full h-20 rounded-md flex items-center fixed top-0 px-4 gap-4 z-50">
				{/* Left Section: Logo and Home (visible on md and up) */}
				<div className="flex items-center gap-4 bg-amber-50 rounded-4xl p-2">
					<Image
						src="/logo.svg"
						alt="Logo"
						width={30}
						height={30}
						className="object-contain"
					/>
					{/* Home button shown on medium screens and up */}
					<button className="hidden md:flex min-w-[150px] items-center justify-between gap-6 px-2 py-2 rounded-full border border-black text-black hover:bg-white hover:text-black transition-colors">
						<span className="text-sm font-bold">Home</span>
						<span className="text-[8px] font-black py-1 px-3 rounded-full text-black">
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

				{/* Center Section: Navigation buttons for larger screens */}
				<div className="hidden md:flex gap-4">
					<Outlined
						title="Discover"
						badge="20 Products"
						onClick={() => console.log("Discover clicked")}
					/>
					<Outlined
						title="Shop"
						badge="15 Items"
						onClick={() => console.log("Shop clicked")}
					/>
					<Outlined title="Offers" badge="5 New" />
				</div>

				{/* Right Section: "Register for Free" for larger screens */}
				<div className="hidden md:flex bg-amber-400 rounded-4xl p-2 items-center gap-4 ml-auto">
					<button className="min-w-[150px] flex items-center justify-between gap-6 px-2 py-2 rounded-full text-black hover:bg-white hover:text-black transition-colors">
						<span className="text-sm font-bold">Register for Free</span>
						<span className="text-[8px] font-black py-1 px-3 rounded-full text-black">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								fill="currentColor"
								viewBox="0 0 24 24"
								className="w-4 h-4">
								<path d="M10 17l5-5-5-5v10z" />
							</svg>
						</span>
					</button>
				</div>

				{/* Hamburger Menu (visible on small screens) */}
				<div className="flex md:hidden ml-auto">
					<button
						onClick={() => setIsMenuOpen(!isMenuOpen)}
						className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
						{isMenuOpen ? (
							// Close icon
							<svg
								className="h-6 w-6 text-gray-200"
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								aria-hidden="true">
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M6 18L18 6M6 6l12 12"
								/>
							</svg>
						) : (
							// Hamburger icon
							<svg
								className="h-6 w-6 text-gray-200"
								xmlns="http://www.w3.org/2000/svg"
								fill="none"
								viewBox="0 0 24 24"
								stroke="currentColor"
								aria-hidden="true">
								<path
									strokeLinecap="round"
									strokeLinejoin="round"
									strokeWidth="2"
									d="M4 6h16M4 12h16M4 18h16"
								/>
							</svg>
						)}
					</button>
				</div>
			</nav>

			{/* Mobile Menu Overlay */}
			{isMenuOpen && (
				<div className="md:hidden fixed top-20 left-0 w-full p-4 z-40 bg-neutral-600">
					<div className="flex flex-col gap-4">
						<button className="min-w-[150px] flex items-center justify-between gap-6 px-2 py-2 rounded-full border border-black text-black hover:bg-white hover:text-black transition-colors">
							<span className="text-sm font-bold">Home</span>
							<span className="text-[8px] font-black py-1 px-3 rounded-full text-black">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									fill="currentColor"
									viewBox="0 0 24 24"
									className="w-4 h-4">
									<path d="M10 17l5-5-5-5v10z" />
								</svg>
							</span>
						</button>
						<Outlined
							title="Discover"
							badge="20 Products"
							onClick={() => {
								console.log("Discover clicked");
								setIsMenuOpen(false);
							}}
						/>
						<Outlined
							title="Shop"
							badge="15 Items"
							onClick={() => {
								console.log("Shop clicked");
								setIsMenuOpen(false);
							}}
						/>
						<Outlined
							title="Offers"
							badge="5 New"
							onClick={() => setIsMenuOpen(false)}
						/>
						<button className="min-w-[150px] flex items-center justify-between gap-6 px-2 py-2 rounded-full text-black transition-colors bg-amber-400 hover:bg-white hover:text-black">
							<span className="text-sm font-bold">Register for Free</span>
							<span className="text-[8px] font-black py-1 px-3 rounded-full text-black">
								<svg
									xmlns="http://www.w3.org/2000/svg"
									fill="currentColor"
									viewBox="0 0 24 24"
									className="w-4 h-4">
									<path d="M10 17l5-5-5-5v10z" />
								</svg>
							</span>
						</button>
					</div>
				</div>
			)}
		</>
	);
};

export default Navbar;
