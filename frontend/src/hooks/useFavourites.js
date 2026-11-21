import { useSyncExternalStore } from 'react'
import { favouritesStore } from '@/utils/favouritesStore'

/**
 * Saved listings (the heart button), kept in the browser's localStorage for now.
 *   const { isFavourite, toggle } = useFavourites()
 *   <button onClick={() => toggle(listing.id)}>{isFavourite(listing.id) ? 'Saved' : 'Save'}</button>
 * When the backend supports it, swap the store for API calls here only.
 */
export function useFavourites() {
  const favourites = useSyncExternalStore(favouritesStore.subscribe, favouritesStore.getSnapshot)
  return {
    favourites,
    isFavourite: (id) => favourites.includes(id),
    toggle: favouritesStore.toggle,
  }
}
