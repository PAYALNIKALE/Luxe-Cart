const KEY = "luxe_cart_wishlist";

export function getWishlist() {
  if (typeof window === "undefined") return [];
  return JSON.parse(localStorage.getItem(KEY) || "[]");
}

export function isWishlisted(id) {
  return getWishlist().includes(id);
}

export function toggleWishlist(id) {
  const wishlist = getWishlist();
  const updated = wishlist.includes(id)
    ? wishlist.filter(x => x !== id)
    : [...wishlist, id];

  localStorage.setItem(KEY, JSON.stringify(updated));
  return updated;
}
