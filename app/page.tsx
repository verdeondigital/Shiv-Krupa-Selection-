"use client";

import { useState } from "react";
import { products, categories, Category, SubCategory, getProductsBySubCategory } from "@/lib/products";
import { CategoryTabs } from "@/app/components/CategoryTabs";
import { StockFilter } from "@/app/components/StockFilter";
import { ProductCard } from "@/app/components/ProductCard";
import { CartSidebar } from "@/app/components/CartSidebar";
import { CartIcon } from "@/app/components/CartIcon";
import { LoginButton } from "@/app/components/LoginButton";
import { CartProvider } from "@/lib/cart-context";
import { AuthProvider } from "@/lib/auth-context";
import { getWhatsAppLink } from "@/lib/whatsapp";

const businessLocation = "Tankara, Morbi, Gujarat";

export default function Home() {
  const generalEnquiry = getWhatsAppLink(
    "Hello Shiv Krupa Selection! I would like to enquire about your products and custom tailoring."
  );

  // Initial products - first category and subcategory
  const initialProducts = getProductsBySubCategory("paint-fabric", "paint");
  const [displayProducts, setDisplayProducts] = useState(initialProducts);

  return (
    <AuthProvider>
      <CartProvider>
        <main>
          <div className="announcement">
            PREMIUM FABRICS & PAINTS <span>•</span> CUSTOM TAILORING <span>•</span> ETHNIC WEAR <span>•</span> SUITS
          </div>

          <header className="navbar">
            <a href="#home" className="brand" aria-label="Shiv Krupa Selection home">
              <img
                src="/logo.jpeg"
                alt="Shiv Krupa Selection logo"
                width={68}
                height={68}
                className="brand-logo"
              />
              <span className="brand-copy">
                <strong>SHIV KRUPA</strong>
                <small>SELECTION</small>
              </span>
            </a>

            <nav className="nav-links" aria-label="Main navigation">
              <a href="#home">Home</a>
              <a href="#products">Shop All</a>
              <a href="#paint-fabric">Paint & Fabric</a>
              <a href="#ethnic-wear">Ethnic Wear</a>
              <a href="#suits">Suits</a>
              <a href="#tailoring">Custom Tailoring</a>
              <a href="#locations">Locations</a>
            </nav>

            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <CartIcon />
              <LoginButton />
            </div>
          </header>

          <section className="hero" id="home">
            <div className="hero-content">
              <span className="eyebrow"><span className="gold-line" /> THE SHIV KRUPA EDIT</span>
              <h1>
                MADE TO
                <br />
                <em>MAKE</em> AN
                <br />
                IMPRESSION.
              </h1>
              <p>
                Discover distinctive fabrics, premium paints, ethnic wear and bespoke suits.
                Find a look that feels unmistakably yours.
              </p>
              <div className="hero-actions">
                <a href="#products" className="button-gold">EXPLORE COLLECTIONS <span>↗</span></a>
                <a href="#tailoring" className="button-outline">CUSTOM TAILORING</a>
              </div>
              <div className="hero-note"><span>✦</span> YOUR STYLE. YOUR FIT. YOUR IDENTITY.</div>
            </div>

            <div className="hero-visual" role="img" aria-label="Editorial menswear styling">
              <div className="hero-image" />
              <div className="hero-image-label">
                <span>THE SIGNATURE EDITION</span>
                <span>SHIV KRUPA SELECTION</span>
              </div>
              <div className="hero-stamp"><span>SKS</span><small>EST. STYLE</small></div>
            </div>
          </section>

          <section className="trust-strip" aria-label="Our service highlights">
            <div>✦ SELECTED FABRICS</div>
            <div>✦ PREMIUM PAINTS</div>
            <div>✦ ETHNIC WEAR</div>
            <div>✦ BESPOKE SUITS</div>
            <div>✦ PERSONAL FITTING</div>
            <div>✦ PAN-INDIA DELIVERY</div>
          </section>

          <section className="products-section section" id="products">
            <div className="section-heading products-heading">
              <div>
                <span className="eyebrow">THE COMPLETE COLLECTION</span>
                <h2>SHOP BY CATEGORY</h2>
              </div>
              <p>
                Explore paints, fabrics, ethnic wear and suits. Choose your category, select options and send your order on WhatsApp or add to cart.
              </p>
            </div>

            <CategoryTabs products={displayProducts} onProductsChange={setDisplayProducts} />

            <StockFilter products={displayProducts} onFilterChange={setDisplayProducts} />

            <div className="product-grid">
              {displayProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {displayProducts.length === 0 && (
              <div className="no-products" style={{ textAlign: "center", padding: "40px", color: "var(--muted)" }}>
                <p>No products found in this category.</p>
                <p style={{ fontSize: "12px" }}>Try selecting a different category or enable "Show out of stock items".</p>
              </div>
            )}
          </section>

          <section className="tailoring" id="tailoring">
            <div className="tailoring-image" role="img" aria-label="Custom tailoring" />
            <div className="tailoring-content">
              <span className="eyebrow">PERSONAL STYLE, PERSONAL FIT</span>
              <h2>THE RIGHT FIT.<br /><em>THE RIGHT FEEL.</em></h2>
              <p>
                Looking for a personalised fit? Connect with Shiv Krupa Selection
                to discuss your fabric, paint, ethnic wear or custom tailoring requirements.
              </p>
              <a href={generalEnquiry} target="_blank" rel="noopener noreferrer" className="button-gold">
                ENQUIRE ABOUT TAILORING <span>↗</span>
              </a>
            </div>
          </section>

          <section className="locations section" id="locations">
            <div className="section-heading centered">
              <span className="eyebrow">ONE STORE. PAN-INDIA DELIVERY.</span>
              <h2>OUR LOCATION & DELIVERY</h2>
              <p>Visit our branch in Tankara, Morbi, Gujarat, or order from anywhere in India.</p>
            </div>
            <div className="city-grid">
              <div className="city-card">
                <span>OUR ONLY BRANCH</span>
                <h3>Tankara, Morbi</h3>
                <p>GUJARAT, INDIA</p>
              </div>
              <div className="city-card delivery-card">
                <span>DELIVERY NETWORK</span>
                <h3>All India</h3>
                <p>DELIVERY AVAILABLE ACROSS INDIA</p>
              </div>
            </div>
          </section>

          <section className="contact-banner" id="contact">
            <span className="eyebrow">LET&apos;S FIND YOUR STYLE</span>
            <h2>YOUR NEXT LOOK STARTS HERE.</h2>
            <p>For fabric, paint, ethnic wear, suit enquiries and custom tailoring, speak with our team.</p>
            <a href={generalEnquiry} target="_blank" rel="noopener noreferrer" className="button-gold">
              CONTACT SHIV KRUPA <span>↗</span>
            </a>
          </section>

          <footer className="footer">
            <a href="#home" className="footer-brand">
              SHIV KRUPA SELECTION
              <span>FABRICS • PAINTS • ETHNIC WEAR • SUITS • CUSTOM TAILORING</span>
            </a>
            <p>&copy; 2026 Shiv Krupa Selection. All rights reserved.</p>
            <a href="#home" className="back-to-top">BACK TO TOP ↑</a>
          </footer>

          <CartSidebar />
        </main>
      </CartProvider>
    </AuthProvider>
  );
}