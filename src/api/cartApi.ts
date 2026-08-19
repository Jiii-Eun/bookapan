const API_URL = "http://localhost:5173/cart";

export const getCart = async (id: string) => {
  const response = await fetch(`${API_URL}/users/${id}/cart`);
  return response.json();
};

export const addToCart = async (
  id: string,
  isbn13: string,
  title: string,
  cover: string,
  priceStandard: number,
  quantity: number,
) => {
  const response = await fetch(`${API_URL}/users/${id}/cart`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      userId: id,
      isbn13: isbn13,
      title: title,
      cover: cover,
      priceStandard: priceStandard,
      quantity: quantity,
    }),
  });
  return response.json();
};

export const removeFromCart = async (id: string, itemId: string) => {
  const response = await fetch(`${API_URL}/users/${id}/cart/${itemId}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  });
  return response.json();
};

export const clearCart = async (id: string) => {
  const response = await fetch(`${API_URL}/users/${id}/cart`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  });
  return response.json();
};
