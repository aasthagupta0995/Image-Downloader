import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useStore = create(
  persist(
    (set) => ({
      images: [],
      setImages: (image) => set((state) => ({
        images: [...state.images, image]
      })),
      deleteImage: (id) => set((state) => ({
        images: state.images.filter((item) => item.id !== id)
      })),
    }),
    {
      name: "image-storage"
    }
  )
)