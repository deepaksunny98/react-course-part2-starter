import { create } from "zustand";

interface CounterStore {
	user: string;
	loginUser: (userName: string) => void;
	logoutUser: () => void;
}

const useAuthStore = create<CounterStore>((set) => ({
	user: "",
	loginUser: (userName) => set(() => ({ user: userName })),
	logoutUser: () => set(() => ({ user: "" })),
}));

export default useAuthStore;
