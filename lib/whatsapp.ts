
const WHATSAPP_NUMBER = "918799668709";

export function getWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getProductOrderLink(product: {
  name: string;
  price: number;
  size?: string;
  color?: string;
  quantity?: number;
}) {
  const message = `
Hello Shiv Krupa Selection!

I want to order this product:

Product: ${product.name}
Price: ₹${product.price}
Size: ${product.size || "To be confirmed"}
Colour: ${product.color || "To be confirmed"}
Quantity: ${product.quantity || 1}

Please confirm availability and delivery details.

Thank you!
`;

  return getWhatsAppLink(message);
}
