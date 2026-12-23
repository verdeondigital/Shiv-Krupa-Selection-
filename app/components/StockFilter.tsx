"use client";

import { useState, useCallback } from "react";
import { Product } from "@/lib/products";

interface StockFilterProps {
  products: Product[];
  onFilterChange: (filteredProducts: Product[]) => void;
}

export function StockFilter({ products, onFilterChange }: StockFilterProps) {
  const [showOutOfStock, setShowOutOfStock] = useState(false);
  const outOfStockCount = products.filter((p) => !p.inStock).length;
  const inStockCount = products.filter((p) => p.inStock).length;

  const handleChange = useCallback((checked: boolean) => {
    setShowOutOfStock(checked);
    const filtered = checked ? products : products.filter((p) => p.inStock);
    onFilterChange(filtered);
  }, [onFilterChange, products]);

  return (
    <div className="stock-filter">
      <label className="stock-filter-label">
        <input
          type="checkbox"
          checked={showOutOfStock}
          onChange={(e) => handleChange(e.target.checked)}
          className="stock-filter-checkbox"
        />
        <span className="stock-filter-text">
          Show out of stock items
          {outOfStockCount > 0 && (
            <span className="stock-filter-count">({outOfStockCount})</span>
          )}
        </span>
      </label>
      <div className="stock-summary" aria-live="polite">
        <span className="in-stock-count">✓ In stock: {inStockCount}</span>
        {outOfStockCount > 0 && (
          <span className="out-of-stock-count">✕ Out of stock: {outOfStockCount}</span>
        )}
      </div>
    </div>
  );
}