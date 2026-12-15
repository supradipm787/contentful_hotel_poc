const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

async function fetchData(endpoint) {
  const response = await fetch(`${API_BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  const result = await response.json();

  if (!result.success) {
    throw new Error(result.message || "Unable to retrieve data");
  }

  return result.data;
}

export function fetchHotels() {
  return fetchData("/hotels");
}

export function fetchPromotions() {
  return fetchData("/promotions");
}

//The function creates promotions
export async function createPromotion(promotion) {
  const response = await fetch(`${API_BASE_URL}/promotions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(promotion)
  });

  const result = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(
      result.message || "Unable to create promotional offer"
    );
  }

  return result.data;
}