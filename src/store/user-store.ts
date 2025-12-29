import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { User, Favorite, UserNote, ReadingProgress } from '@/types';

interface UserState {
  // User data
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;

  // User content
  favorites: Favorite[];
  notes: UserNote[];
  progress: ReadingProgress[];

  // Actions
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;

  // Favorites
  addFavorite: (pointId: number) => void;
  removeFavorite: (pointId: number) => void;
  isFavorite: (pointId: number) => boolean;

  // Notes
  setNote: (pointId: number, content: string) => void;
  getNote: (pointId: number) => UserNote | undefined;

  // Progress
  markAsCompleted: (pointId: number) => void;
  isCompleted: (pointId: number) => boolean;
  getCompletedCount: () => number;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      isAuthenticated: false,
      isLoading: true,
      favorites: [],
      notes: [],
      progress: [],

      // User actions
      setUser: (user) => set({ 
        user, 
        isAuthenticated: !!user,
        isLoading: false 
      }),
      
      setLoading: (isLoading) => set({ isLoading }),
      
      logout: () => set({ 
        user: null, 
        isAuthenticated: false,
        favorites: [],
        notes: [],
        progress: []
      }),

      // Favorites actions
      addFavorite: (pointId) => {
        const { favorites, user } = get();
        if (!user) return;
        
        const newFavorite: Favorite = {
          id: crypto.randomUUID(),
          user_id: user.id,
          point_id: pointId,
          created_at: new Date().toISOString()
        };
        
        set({ favorites: [...favorites, newFavorite] });
      },

      removeFavorite: (pointId) => {
        const { favorites } = get();
        set({ favorites: favorites.filter(f => f.point_id !== pointId) });
      },

      isFavorite: (pointId) => {
        const { favorites } = get();
        return favorites.some(f => f.point_id === pointId);
      },

      // Notes actions
      setNote: (pointId, content) => {
        const { notes, user } = get();
        if (!user) return;

        const existingIndex = notes.findIndex(n => n.point_id === pointId);
        
        if (existingIndex >= 0) {
          const updatedNotes = [...notes];
          updatedNotes[existingIndex] = {
            ...updatedNotes[existingIndex],
            content,
            updated_at: new Date().toISOString()
          };
          set({ notes: updatedNotes });
        } else {
          const newNote: UserNote = {
            id: crypto.randomUUID(),
            user_id: user.id,
            point_id: pointId,
            content,
            updated_at: new Date().toISOString()
          };
          set({ notes: [...notes, newNote] });
        }
      },

      getNote: (pointId) => {
        const { notes } = get();
        return notes.find(n => n.point_id === pointId);
      },

      // Progress actions
      markAsCompleted: (pointId) => {
        const { progress, user } = get();
        if (!user) return;

        const existingIndex = progress.findIndex(p => p.point_id === pointId);
        
        if (existingIndex >= 0) {
          const updatedProgress = [...progress];
          updatedProgress[existingIndex] = {
            ...updatedProgress[existingIndex],
            completed: true,
            last_viewed_at: new Date().toISOString()
          };
          set({ progress: updatedProgress });
        } else {
          const newProgress: ReadingProgress = {
            user_id: user.id,
            point_id: pointId,
            completed: true,
            last_viewed_at: new Date().toISOString()
          };
          set({ progress: [...progress, newProgress] });
        }
      },

      isCompleted: (pointId) => {
        const { progress } = get();
        return progress.some(p => p.point_id === pointId && p.completed);
      },

      getCompletedCount: () => {
        const { progress } = get();
        return progress.filter(p => p.completed).length;
      },
    }),
    {
      name: 'palabra-profetica-storage',
      partialize: (state) => ({
        favorites: state.favorites,
        notes: state.notes,
        progress: state.progress,
      }),
    }
  )
);
