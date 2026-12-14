import { create } from "zustand";
import { persist } from "zustand/middleware";

// Types & Interfaces
interface MyGOState {
	image: string | undefined;
	blur: number;
	opacity: number;

	setImage: (image: string | undefined) => void;
	setBlur: (blur: number) => void;
	setOpacity: (opacity: number) => void;
};



export const useMyGOStore = create<MyGOState>()(
	persist(
		set => ({
			image: undefined,
			blur: 0,
			opacity: 1,

			setImage: (image) => set({ image }),
			setBlur: (blur) => set({ blur }),
			setOpacity: (opacity) => set({ opacity }),
		}),
		{
			name: "mygo-store",
			partialize: (state) => ({
				image: state.image,
				blur: state.blur,
				opacity: state.opacity,
			}),
		}
	)
);