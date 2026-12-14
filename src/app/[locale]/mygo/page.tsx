// Components & UI
import { BookmarkList } from "@/components/main/mygo/bookmark-list";
import { SettingsSheet } from "@/components/main/mygo/settings-sheet";
import { Wallpaper } from "@/components/main/mygo/wallpaper";
import { Container } from "@/components/ui/container";



export default function MyGOPage() {
	return (
		<div
			data-gutter="none"
			className="fixed inset-0 bg-background z-1 isolate"
		>
			<SettingsSheet className="absolute top-3.75 right-3.75 sm:top-8 sm:right-8" />
			<div className="size-full py-16 overflow-y-auto scrollbar-none">
				<Container className="content-center min-h-full" width={480}>
					<BookmarkList />
				</Container>
			</div>
			<Wallpaper />
		</div>
	);
}