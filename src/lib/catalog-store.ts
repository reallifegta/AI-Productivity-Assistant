import { useSyncExternalStore } from "react";
import { seedListings, type Listing } from "./mock-data";

let listings: Listing[] = seedListings.map((listing) => ({ ...listing }));
const subscribers = new Set<() => void>();

const emit = () => {
  subscribers.forEach((fn) => fn());
};

const subscribe = (fn: () => void) => {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
};

const getSnapshot = () => listings;

export function useListings() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export function updateListing(id: string, patch: Partial<Listing>) {
  listings = listings.map((listing) =>
    listing.id === id ? { ...listing, ...patch } : listing,
  );
  emit();
}

export function addListing(listing: Listing) {
  listings = [listing, ...listings];
  emit();
}

export function removeListing(id: string) {
  listings = listings.filter((listing) => listing.id !== id);
  emit();
}
