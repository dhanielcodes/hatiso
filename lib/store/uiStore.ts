import { create } from 'zustand';

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info' | 'warning';
  title?: string;
  message: string;
}

/** Which Solutions tab the home page shows; the navbar's "For Business" link switches it to business. */
export type SolutionsTab = 'personal' | 'business';

interface UiState {
  solutionsTab: SolutionsTab;
  setSolutionsTab: (tab: SolutionsTab) => void;
  isMobileMenuOpen: boolean;
  toasts: ToastMessage[];
  setMobileMenuOpen: (isOpen: boolean) => void;
  toggleMobileMenu: () => void;
  showToast: (toast: Omit<ToastMessage, 'id'>) => void;
  dismissToast: (id: string) => void;
}

export const useUiStore = create<UiState>((set) => ({
  solutionsTab: 'personal',
  setSolutionsTab: (tab) => set({ solutionsTab: tab }),
  isMobileMenuOpen: false,
  toasts: [],

  setMobileMenuOpen: (isOpen) => set({ isMobileMenuOpen: isOpen }),
  toggleMobileMenu: () => set((state) => ({ isMobileMenuOpen: !state.isMobileMenuOpen })),

  showToast: (toast) => {
    const id = Math.random().toString(36).substring(2, 9);
    set((state) => ({
      toasts: [...state.toasts, { ...toast, id }],
    }));

    setTimeout(() => {
      set((state) => ({
        toasts: state.toasts.filter((t) => t.id !== id),
      }));
    }, 4000);
  },

  dismissToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),
}));
