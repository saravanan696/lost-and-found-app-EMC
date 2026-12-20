import { useEffect, useState } from "react";

const itemPhotos = [
  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=900&q=85",
];

export function useItems() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadItems() {
      try {
        setLoading(true);
        setError("");
        const response = await fetch(
          "https://dummyjson.com/products?limit=6&select=id,title,category,description,thumbnail",
          { signal: controller.signal },
        );
        if (!response.ok) {
          throw new Error(`Sample items request failed (${response.status})`);
        }
        const result = await response.json();
        const apiItems = result.products.map((product, index) => ({
          id: `api-${product.id}`,
          type: index % 2 === 0 ? "found" : "lost",
          name: product.title,
          category: product.category.replace(/-/g, " "),
          location: ["Downtown Community Center", "Prospect Park", "Union Street Station"][index % 3],
          date: new Date(Date.now() - (index + 1) * 86400000).toISOString().slice(0, 10),
          description: `${product.description} This is a sample listing added to demonstrate the community feed.`,
          image: itemPhotos[index % itemPhotos.length] || product.thumbnail,
          ownerId: `sample-owner-${product.id}`,
          ownerName: "Community Member",
          createdAt: new Date(Date.now() - index * 3600000).toISOString(),
          status: "open",
          claims: [],
          source: "sample-api",
        }));
        setItems(apiItems);
      } catch (requestError) {
        if (requestError.name !== "AbortError") {
          setError("Community sample listings could not be refreshed. Showing saved reports instead.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadItems();
    return () => controller.abort();
  }, []);

  return { items, loading, error };
}
