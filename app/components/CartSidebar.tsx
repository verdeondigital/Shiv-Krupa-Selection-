"use client";

import { useCart } from "@/lib/cart-context";
import { getWhatsAppLink } from "@/lib/whatsapp";
import Image from "next/image";

export function CartSidebar() {
  const { items, isOpen, closeCart, removeFromCart, updateQuantity, getTotalItems, getTotalPrice, clearCart } = useCart();

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  function sendCartOrder() {
    if (items.length === 0) return;

    const message = [
      "Hello Shiv Krupa Selection! I would like to place an order for my cart items.",
      "",
      "CART ITEMS:",
      ...items.map((item, index) => {
        const isSuit = item.product.category === "suits" && item.product.subCategory === "suit";
        const isJacket = item.product.category === "ethnic-wear" && item.product.subCategory === "jackets";
        const isFabric = item.product.category === "paint-fabric" &&
          (item.product.subCategory === "fabric" || item.product.subCategory === "lining" || item.product.subCategory === "cotton");
        const isEthnicFabric = item.product.category === "ethnic-wear" && item.product.subCategory === "fabric";
        const isSuitFabric = item.product.category === "suits" && item.product.subCategory === "suit-fabric";
        const isPaint = item.product.category === "paint-fabric" && item.product.subCategory === "paint";

        const unitPrice = item.product.price * (item.meters || 1);
        const itemTotal = unitPrice * item.quantity;

        return [
          `${index + 1}. ${item.product.name}`,
          `   Category: ${getCategoryLabel(item.product.category)}`,
          item.product.fabricType ? `   Fabric: ${item.product.fabricType}` : "",
          item.product.color ? `   Color: ${item.product.color}` : "",
          item.product.variation ? `   Variation: ${item.product.variation}` : "",
          `   Price: ₹${item.product.price}${isSuit || isJacket ? "" : " / metre"}`,
          item.product.mrp ? `   MRP: ₹${item.product.mrp}` : "",
          item.product.wrongPrice ? `   Special Price: ₹${item.product.wrongPrice}` : "",
          isSuit || isJacket ? `   Qty: ${item.quantity} piece(s)` :
          isPaint ? `   Qty: ${item.quantity} litre(s)` :
          `   Qty: ${item.meters} metre(s) × ${item.quantity}`,
          `   Size: ${item.size}${item.customSize ? ` (Custom: ${item.customSize})` : ""}`,
          `   Subtotal: ₹${itemTotal}`,
        ].filter(Boolean).join("\n");
      }),
      "",
      `TOTAL: ₹${totalPrice}`,
      `Total items: ${totalItems}`,
      "",
      "DELIVERY DETAILS:",
      ...items.slice(0, 1).map((item) => [
        `City: ${item.city}`,
        `State: ${item.state}`,
      ]).flat(),
      "",
      "Please confirm availability, stitching charges and delivery details.",
    ].filter(Boolean).join("\n");

    window.open(getWhatsAppLink(message), "_blank", "noopener,noreferrer");
    closeCart();
  }

  function getCategoryLabel(category: string) {
    const labels: Record<string, string> = {
      "paint-fabric": "Paint & Fabric",
      "ethnic-wear": "Ethnic Wear",
      suits: "Suits",
    };
    return labels[category] || category;
  }

  if (!isOpen) return null;

  return (
    <>
      <div className="cart-overlay" onClick={closeCart} aria-hidden="true" />
      <aside className="cart-sidebar" role="dialog" aria-label="Shopping cart" aria-modal="true">
        <div className="cart-header">
          <h2>YOUR CART</h2>
          <button className="cart-close" onClick={closeCart} aria-label="Close cart">
            ✕
          </button>
        </div>

        <div className="cart-content">
          {items.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty</p>
              <span>Add some fabrics, suits or ethnic wear to get started</span>
            </div>
          ) : (
            <div className="cart-items">
              {items.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-image">
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      width={80}
                      height={100}
                      className="cart-item-img"
                    />
                  </div>
                  <div className="cart-item-details">
                    <h4>{item.product.name}</h4>
                    <p className="cart-item-category">{getCategoryLabel(item.product.category)}</p>
                    {item.product.fabricType && (
                      <p className="cart-item-fabric">{item.product.fabricType}</p>
                    )}
                    {item.product.color && (
                      <p className="cart-item-color" style={{ fontSize: "9px", color: "#817b70" }}>Color: {item.product.color}</p>
                    )}
                    {item.product.variation && (
                      <p className="cart-item-variation" style={{ fontSize: "9px", color: "#817b70" }}>{item.product.variation}</p>
                    )}
                    <p className="cart-item-price">
                      ₹{item.product.price}{item.product.category === "suits" && item.product.subCategory === "suit" ? "" : " / m"}
                    </p>
                    <div className="cart-item-options">
                      <span>Size: {item.size}</span>
                      {item.customSize && <span>Custom</span>}
                      {item.meters && <span>{item.meters} m × {item.quantity}</span>}
                    </div>
                    <div className="cart-item-quantity">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        aria-label="Decrease quantity"
                        disabled={item.quantity <= 1}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    className="cart-item-remove"
                    onClick={() => removeFromCart(item.id)}
                    aria-label={`Remove ${item.product.name}`}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="cart-footer">
            <div className="cart-summary">
              <div className="cart-total-row">
                <span>Subtotal ({totalItems} items)</span>
                <span>₹{totalPrice}</span>
              </div>
              <div className="cart-total-row">
                <span>Shipping</span>
                <span>Calculated at checkout</span>
              </div>
              <div className="cart-total-row total">
                <span>Total</span>
                <span>₹{totalPrice}+</span>
              </div>
            </div>
            <div className="cart-actions">
              <button className="button-outline cart-clear" onClick={clearCart}>
                CLEAR CART
              </button>
              <button className="button-gold cart-checkout" onClick={sendCartOrder}>
                CHECKOUT ON WHATSAPP <span>↗</span>
              </button>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}