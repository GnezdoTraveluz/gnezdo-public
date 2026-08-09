import { type UserInfo } from 'firebase/auth';
import { create } from 'zustand';
import { persist, type StorageValue } from 'zustand/middleware';
export interface CompleteAuthData {
    firstName: string;
    lastName: string;
    feathersId: string;
    email: string;
    jwt: string;
    phone?: string;
    userMeta: UserInfo[];
    companyName?: string;
}
interface CompleteAuthStore {
    data: CompleteAuthData | null;
    setData: (data: CompleteAuthData) => void;
    removeData: () => void;
}
const useCompleteAuthStore = create<CompleteAuthStore>()(persist<CompleteAuthStore>((set: (partial: Partial<CompleteAuthStore>) => void) => ({
    data: null,
    setData: (data: CompleteAuthData) => set({ data }),
    removeData: () => set({ data: null })
}), {
    name: 'ss-cmp-auth',
    storage: {
        getItem: (key: string) => {
            throw new Error("public-skeleton: not implemented");
        },
        setItem: (key: string, value: StorageValue<CompleteAuthStore>) => {
            throw new Error("public-skeleton: not implemented");
        },
        removeItem: (key: string) => {
            throw new Error("public-skeleton: not implemented");
        }
    }
}));
export default useCompleteAuthStore;
