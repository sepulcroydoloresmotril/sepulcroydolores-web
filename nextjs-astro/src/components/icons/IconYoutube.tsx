import type { ReactElement } from "react";

interface Props {
	size?: string | number;
	className?: string;
	title?: string;
}

export default function IconYoutube({ size: sizeProp = "64", className }: Props): ReactElement {
	const size = Number(sizeProp) + 14;
	return (
<span className={className}>
	<svg
		width={`${+size}px`}
		height={`${+size}px`}
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
	>
		<path
			d="M21.8 8.001a2.75 2.75 0 0 0-1.94-1.94C18.1 5.5 12 5.5 12 5.5s-6.1 0-7.86.56a2.75 2.75 0 0 0-1.94 1.94A28.5 28.5 0 0 0 2 12a28.5 28.5 0 0 0 .2 4 2.75 2.75 0 0 0 1.94 1.94C5.9 18.5 12 18.5 12 18.5s6.1 0 7.86-.56a2.75 2.75 0 0 0 1.94-1.94 28.5 28.5 0 0 0 .2-4 28.5 28.5 0 0 0-.2-4Z"
			fill="currentColor"
		/>
		<path d="M10 15.5 15.5 12 10 8.5v7Z" fill="currentColor" />
	</svg>
</span>
	);
}
