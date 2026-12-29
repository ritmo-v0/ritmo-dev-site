import styles from "./bookmark-list.module.css";
import { cn } from "cn";

// Components & UI
import { HighlightList } from "@/components/common/highlight-list";
import { Image, Link } from "@/components/typography";

// Types & Interfaces
import type { Bookmark } from "@/lib/mygo/types";

// Constants & Variables
import { BOOKMARKS } from "@/lib/mygo/constants";



export function BookmarkList() {
	return (
		<HighlightList>
			<ul className="grid grid-cols-1">
				{BOOKMARKS.map((bookmark, index) => (
					<BookmarkLink key={bookmark.id} bookmark={bookmark} index={index} />
				))}
			</ul>
		</HighlightList>
	);
}

function BookmarkLink({ bookmark, index }: { bookmark: Bookmark, index: number }) {
	return (
		<li
			className={styles.item}
			style={{ "--index": index } as React.CSSProperties}
		>
			<Link
				data-highlight
				href={bookmark.href}
				variant="nothing"
				className="flex items-center gap-3 p-2"
				target="_self"
			>
				<Image
					src={bookmark.image}
					alt=""
					className={cn(
						"shrink-0 grid content-center size-8 rounded-lg after:ring-0",
						bookmark.image.endsWith(".svg") && "p-2 bg-black dark:bg-background [&_img]:rounded-none",
					)}
					width={24} height={24}
					loading="eager"
					fetchPriority="high"
					unoptimized
				/>
				<span className="font-medium text-sm/tight dark:text-shadow-xs truncate">
					{bookmark.label}
				</span>
			</Link>
		</li>
	);
}