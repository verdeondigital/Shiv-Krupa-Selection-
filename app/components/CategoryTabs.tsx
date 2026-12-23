"use client";

import { useState, useCallback } from "react";
import { categories, Category, SubCategory, Product, getProductsBySubCategory } from "@/lib/products";

interface CategoryTabsProps {
  products: Product[];
  onProductsChange: (products: Product[]) => void;
}

export function CategoryTabs({ products: initialProducts, onProductsChange }: CategoryTabsProps) {
  const [activeCategory, setActiveCategory] = useState<Category>("paint-fabric");
  const [activeSubCategory, setActiveSubCategory] = useState<SubCategory>("paint");

  const currentCategory = categories.find((c) => c.id === activeCategory);
  const subCategories = currentCategory?.subCategories || [];

  // Auto-select first subcategory when category changes
  const handleCategoryChange = useCallback((category: Category) => {
    setActiveCategory(category);
    const cat = categories.find((c) => c.id === category);
    if (cat?.subCategories[0]) {
      setActiveSubCategory(cat.subCategories[0].id);
    }
  }, []);

  const handleSubCategoryChange = useCallback((subCategory: SubCategory) => {
    setActiveSubCategory(subCategory);
    const filtered = getProductsBySubCategory(activeCategory, subCategory);
    onProductsChange(filtered);
  }, [activeCategory, onProductsChange]);

  // Update products when component mounts or category changes
  const filteredProducts = getProductsBySubCategory(activeCategory, activeSubCategory);

  return (
    <div className="category-tabs-section">
      {/* Main Category Tabs */}
      <div className="category-tabs" role="tablist" aria-label="Product categories">
        {categories.map((category) => (
          <button
            key={category.id}
            role="tab"
            aria-selected={activeCategory === category.id}
            aria-controls={`panel-${category.id}`}
            onClick={() => handleCategoryChange(category.id)}
            className={`category-tab ${activeCategory === category.id ? "active" : ""}`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Sub-category Tabs */}
      {subCategories.length > 1 && (
        <div className="sub-category-tabs" role="tablist" aria-label={`${currentCategory?.label} sub-categories`}>
          {subCategories.map((subCat) => (
            <button
              key={subCat.id}
              role="tab"
              aria-selected={activeSubCategory === subCat.id}
              aria-controls={`panel-${subCat.id}`}
              onClick={() => handleSubCategoryChange(subCat.id)}
              className={`sub-category-tab ${activeSubCategory === subCat.id ? "active" : ""}`}
            >
              {subCat.label}
            </button>
          ))}
        </div>
      )}

      {/* Product count indicator */}
      <div className="product-count" aria-live="polite">
        {filteredProducts.length} product{filteredProducts.length !== 1 ? "s" : ""} found
      </div>
    </div>
  );
}