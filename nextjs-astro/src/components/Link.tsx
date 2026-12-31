import type { AnchorHTMLAttributes } from "react";
import NextLink from "next/link";
import { cx } from "@/lib/cx";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export default function Link({ className, href, children, ...props }: Props) {
	const classes = cx("underline text-brand-black hover:text-brand-accent dark:text-brand-pearl", className);
	if (href.startsWith("/") && !href.startsWith("//")) {
		return (
			<NextLink {...props} href={href} className={classes}>
				{children}
			</NextLink>
		);
	}
	return (
		<a {...props} href={href} className={classes}>
			{children}
		</a>
	);
}
