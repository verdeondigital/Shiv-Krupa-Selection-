"use client";

import { useState } from "react";
import Image from "next/image";
import { getWhatsAppLink } from "@/lib/whatsapp";
import { Product } from "@/lib/products";
import { useCart } from "@/lib/cart-context";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [size, setSize] = useState("");
  const [customSize, setCustomSize] = useState("");
  const [meters, setMeters] = useState("1");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [addedToCart, setAddedToCart] = useState(false);
  const { addToCart } = useCart();

  function sendOrder() {
    if (!size || !city.trim() || !state.trim()) {
      alert("Please select your size, city and state.");
      return;
    }

    if (size === "Custom measurements" && !customSize.trim()) {
      alert("Please enter your custom measurements.");
      return;
    }

    const isSuit = product.category === "suits" && product.subCategory === "suit";
    const isFabric = product.category === "paint-fabric" &&
      (product.subCategory === "fabric" || product.subCategory === "lining" || product.subCategory === "cotton");
    const isEthnicFabric = product.category === "ethnic-wear" && product.subCategory === "fabric";
    const isSuitFabric = product.category === "suits" && product.subCategory === "suit-fabric";
    const isJacket = product.category === "ethnic-wear" && product.subCategory === "jackets";

    let quantity = 1;
    if (isFabric || isEthnicFabric || isSuitFabric) {
      quantity = Number(meters);
    }

    const message = [
      "Hello Shiv Krupa Selection! I would like to place an order.",
      "",
      `Product: ${product.name}`,
      `Category: ${getCategoryLabel(product.category)}`,
      product.fabricType ? `Fabric: ${product.fabricType}` : "",
      product.color ? `Color: ${product.color}` : "",
      product.variation ? `Variation: ${product.variation}` : "",
      `Price: ₹${product.price}${isSuit || isJacket ? "" : " per metre"}`,
      product.mrp ? `MRP: ₹${product.mrp}` : "",
      product.wrongPrice ? `Special Price: ₹${product.wrongPrice}` : "",
      isSuit || isJacket ? `Quantity: 1 piece` : `Quantity: ${meters} metre(s)`,
      `Size: ${size}`,
      size === "Custom measurements" ? `Measurements: ${customSize}` : "",
      `Delivery city: ${city}`,
      `Delivery state: ${state}`,
      "",
      "Please confirm availability, stitching charges and delivery details.",
    ].filter(Boolean).join("\n");

    window.open(getWhatsAppLink(message), "_blank", "noopener,noreferrer");
  }

  function handleAddToCart() {
    if (!size || !city.trim() || !state.trim()) {
      alert("Please select your size, city and state.");
      return;
    }

    if (size === "Custom measurements" && !customSize.trim()) {
      alert("Please enter your custom measurements.");
      return;
    }

    const isSuit = product.category === "suits" && product.subCategory === "suit";
    const isJacket = product.category === "ethnic-wear" && product.subCategory === "jackets";
    const isFabric = product.category === "paint-fabric" &&
      (product.subCategory === "fabric" || product.subCategory === "lining" || product.subCategory === "cotton");
    const isEthnicFabric = product.category === "ethnic-wear" && product.subCategory === "fabric";
    const isSuitFabric = product.category === "suits" && product.subCategory === "suit-fabric";

    let quantity = 1;
    let metersValue: number | undefined;
    if (isFabric || isEthnicFabric || isSuitFabric) {
      quantity = Number(meters);
      metersValue = Number(meters);
    }

    addToCart({
      product,
      quantity,
      size,
      customSize: size === "Custom measurements" ? customSize : undefined,
      meters: metersValue,
      city,
      state,
    });

    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  }

  function getCategoryLabel(category: Product["category"]) {
    const labels: Record<string, string> = {
      "paint-fabric": "Paint & Fabric",
      "ethnic-wear": "Ethnic Wear",
      suits: "Suits",
    };
    return labels[category] || category;
  }

  function getSubCategoryLabel(subCategory: Product["subCategory"]) {
    const labels: Record<string, string> = {
      paint: "Paint",
      fabric: "Shirt Fabric",
      lining: "Lining Fabric",
      cotton: "Cotton Fabric",
      ethnic: "Ethnic Wear",
      jackets: "Khandan Koti / Jackets",
      suit: "Ready Suits",
      "suit-fabric": "Suit Fabric",
    };
    return labels[subCategory] || subCategory;
  }

  const isSuit = product.category === "suits" && product.subCategory === "suit";
  const isJacket = product.category === "ethnic-wear" && product.subCategory === "jackets";
  const isFabric = product.category === "paint-fabric" &&
    (product.subCategory === "fabric" || product.subCategory === "lining" || product.subCategory === "cotton");
  const isEthnicFabric = product.category === "ethnic-wear" && product.subCategory === "fabric";
  const isSuitFabric = product.category === "suits" && product.subCategory === "suit-fabric";
  const isPaint = product.category === "paint-fabric" && product.subCategory === "paint";

  // For ready-to-wear items (suits, jackets), use product variation as size
  const presetSizes = isSuit ? ["38", "40", "42", "44", "46", "48"] :
                      isJacket ? ["Free Size"] :
                      isPaint ? [] : ["S", "M", "L", "XL", "XXL"];

  return (
    <article className={`product-card ${!product.inStock ? "out-of-stock" : ""}`} key={product.id}>
      {!product.inStock && (
        <div className="out-of-stock-badge">OUT OF STOCK</div>
      )}
      <div className="product-image-wrap">
        <Image
          src={product.image}
          alt={product.name}
          width={600}
          height={800}
          sizes="(max-width: 650px) 50vw, (max-width: 1000px) 33vw, 25vw"
          className="product-image"
        />
        <span className="product-number">NO. {product.id.toUpperCase()}</span>
        <span className="product-image-action">↗</span>
      </div>

      <div className="product-details">
        <div>
          <h3>{product.name}</h3>
          <p className="product-subtitle">
            {product.fabricType || getSubCategoryLabel(product.subCategory).toUpperCase()}
          </p>
          {product.color && (
            <p className="product-color" style={{ fontSize: "8px", color: "#817b70", margin: "4px 0 0", letterSpacing: "0.5px" }}>
              Color: {product.color}
            </p>
          )}
          {product.variation && (
            <p className="product-variation" style={{ fontSize: "8px", color: "#817b70", margin: "4px 0 0", letterSpacing: "0.5px" }}>
              {product.variation}
            </p>
          )}
        </div>
        <div className="product-price-wrapper">
          <p className="product-price">
            ₹{product.price}
            <small>
              {isSuit || isJacket ? " / piece" : " / metre"}
            </small>
          </p>
          {product.mrp && product.mrp > product.price && (
            <p className="product-mrp" style={{ fontSize: "10px", color: "#aaa69e", textDecoration: "line-through", margin: "2px 0 0" }}>
              MRP: ₹{product.mrp}
            </p>
          )}
          {product.wrongPrice && product.wrongPrice < product.price && (
            <p className="product-special-price" style={{ fontSize: "10px", color: "#c0392b", fontWeight: "600", margin: "2px 0 0" }}>
              Special: ₹{product.wrongPrice}
            </p>
          )}
        </div>
      </div>

      <details className="order-details">
        <summary>SELECT OPTIONS &amp; ORDER <span>＋</span></summary>
        <div className="order-fields">
          {(isSuit || isJacket) && (
            // Ready suits/jackets - size selection
            <>
              <label>
                {isSuit ? "Suit size" : "Size"}
                <select value={size} onChange={(event) => setSize(event.target.value)} disabled={!product.inStock}>
                  <option value="">Choose size</option>
                  {presetSizes.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                  <option value="Custom measurements">Custom measurements</option>
                </select>
              </label>
              {size === "Custom measurements" && (
                <label>
                  Your measurements
                  <textarea
                    value={customSize}
                    onChange={(event) => setCustomSize(event.target.value)}
                    placeholder="Enter chest, shoulder, sleeve, length and other measurements"
                    rows={3}
                    disabled={!product.inStock}
                  />
                </label>
              )}
            </>
          )}

          {(isFabric || isEthnicFabric || isSuitFabric) && (
            // Fabrics - size and meters
            <>
              <label>
                {product.subCategory === "ethnic" ? "Garment size" : "Shirt size"}
                <select value={size} onChange={(event) => setSize(event.target.value)} disabled={!product.inStock}>
                  <option value="">Choose size</option>
                  <option value="S">S</option>
                  <option value="M">M</option>
                  <option value="L">L</option>
                  <option value="XL">XL</option>
                  <option value="XXL">XXL</option>
                  <option value="Custom measurements">Custom measurements</option>
                </select>
              </label>

              {size === "Custom measurements" && (
                <label>
                  Your measurements
                  <textarea
                    value={customSize}
                    onChange={(event) => setCustomSize(event.target.value)}
                    placeholder="Enter chest, shoulder, sleeve, length and other measurements"
                    rows={3}
                    disabled={!product.inStock}
                  />
                </label>
              )}

              <label>
                Fabric quantity (metres)
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={meters}
                  onChange={(event) => setMeters(event.target.value)}
                  disabled={!product.inStock}
                />
              </label>
            </>
          )}

          {isPaint && (
            // Paint - just quantity
            <>
              <label>
                Quantity (Litres)
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={meters}
                  onChange={(event) => setMeters(event.target.value)}
                  disabled={!product.inStock}
                />
              </label>
            </>
          )}

          <label>
            Delivery city
            <input
              type="text"
              value={city}
              onChange={(event) => setCity(event.target.value)}
              placeholder="Your city"
              disabled={!product.inStock}
            />
          </label>

          <label>
            Delivery state
            <input
              type="text"
              value={state}
              onChange={(event) => setState(event.target.value)}
              placeholder="Your state"
              disabled={!product.inStock}
            />
          </label>

          <div className="order-actions">
            <button
              type="button"
              className="product-order"
              onClick={sendOrder}
              disabled={!product.inStock}
            >
              {product.inStock ? "SEND ORDER ON WHATSAPP" : "OUT OF STOCK"}
              <span>↗</span>
            </button>
            <button
              type="button"
              className="product-order button-outline"
              onClick={handleAddToCart}
              disabled={!product.inStock || addedToCart}
            >
              {addedToCart ? "ADDED TO CART ✓" : "ADD TO CART"}
              <span>＋</span>
            </button>
          </div>
          <p className="order-help">
            {product.inStock
              ? "Your selected item, size and delivery details will be sent to us on WhatsApp."
              : "This item is currently unavailable. Please check back later."}
          </p>
        </div>
      </details>
    </article>
  );
}