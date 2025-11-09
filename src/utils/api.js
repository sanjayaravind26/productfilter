import products from "../data/products.json";

export async function fetchProducts() {
  return products;
}

export async function fetchFilters(productsList = products) {
  const categories = Array.from(new Set(productsList.map(p => p.category)));
  const brands = Array.from(new Set(productsList.map(p => p.brand)));
  const colors = Array.from(new Set(productsList.map(p => p.color)));

  const sizeMap = {};
  categories.forEach(cat => {
    const sizes = productsList
      .filter(p => p.category === cat && (p.size || p.sizes))
      .map(p => p.size ?? p.sizes)
      .flat()
      .filter(Boolean);

    // ✅ Remove duplicates and sort
    let unique = Array.from(new Set(sizes));

    // ✅ Sort numeric ascending, string alphabetically
    unique.sort((a, b) => {
      const isNumA = !isNaN(a);
      const isNumB = !isNaN(b);
      if (isNumA && isNumB) return Number(a) - Number(b);
      return String(a).localeCompare(String(b));
    });

    sizeMap[cat] = unique;
  });

  // ✅ Sorted fallback union
  const allSizes = Array.from(new Set(Object.values(sizeMap).flat())).sort((a, b) => {
    const isNumA = !isNaN(a);
    const isNumB = !isNaN(b);
    if (isNumA && isNumB) return Number(a) - Number(b);
    return String(a).localeCompare(String(b));
  });

  return { categories, brands, colors, sizeMap, sizes: allSizes };
}



