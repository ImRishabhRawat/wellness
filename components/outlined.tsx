import React from "react";

interface OutlinedProps {
	title: string;
	badge?: string | number;
	onClick?: () => void;
}

const Outlined: React.FC<OutlinedProps> = ({ title, badge, onClick }) => {
	return (
		<button
			onClick={onClick}
			className=" min-w-[100px] flex items-center justify-between gap-6 px-2 py-3 rounded-full border border-white text-white hover:bg-white hover:text-black transition-colors">
			<span className="text-sm font-[300]">{title}</span>
			{badge && (
				<span className="bg-amber-400 text-[10px] font-[500] py-1 px-3 rounded-full text-black">
					{badge}
				</span>)}
		</button>
	);
};

export default Outlined;
