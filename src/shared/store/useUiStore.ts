import { create } from "zustand";

type UIState = {
  activeListingId: string | null;
  isRequestModalOpen: boolean;
  openRequestModal: (listingId: string) => void;
  closeRequestModal: () => void;
};

export const useUIStore = create<UIState>((set) => ({
  activeListingId: null,
  isRequestModalOpen: false,

  openRequestModal: (listingId) =>
    set({
      activeListingId: listingId,
      isRequestModalOpen: true,
    }),

  closeRequestModal: () =>
    set({
      activeListingId: null,
      isRequestModalOpen: false,
    }),
}));
