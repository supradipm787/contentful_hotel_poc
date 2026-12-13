import client from "../config/contentful.js";

// Transform a promotional offer entry
function mapOffer(entry) {
  if (!entry) return null;

  return {
    id: entry.sys.id,
    ...(entry.fields || {})
  };
}

// Transform a hotel entry
function mapHotel(entry) {
  const fields = entry.fields;

  const image = fields.hotelImage?.fields;

  return {
    id: entry.sys.id,
    hotelName: fields.hotelName,
    hotelCode: fields.hotelCode,
    description: fields.description,
    city: fields.city,
    country: fields.country,
    starRating: fields.starRating,
    facilities: fields.facilities,

    hotelImage: image
      ? {
          title: image.title,
          url: image.file?.url
            ? `https:${image.file.url}`
            : null
        }
      : null,

    promotionalOffers: (fields.promotionalOffers || [])
      .map(mapOffer)
  };
}

// Retrieve hotels and their linked offers
export async function getHotels() {
  const response = await client.getEntries({
    content_type: "hotel",
    include: 2,
    limit: 100
  });

  return response.items.map(mapHotel);
}

// Retrieve promotional offers
export async function getPromotions() {
  const response = await client.getEntries({
    content_type: "promotionalOffer",
    limit: 100
  });

  return response.items.map(mapOffer);
}