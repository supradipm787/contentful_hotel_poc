function HotelCard({ hotel }) {
  return (
    <div className="hotel-card">

      {hotel.hotelImage?.url && (
        <img
          src={hotel.hotelImage.url}
          alt={hotel.hotelName}
          className="hotel-image"
        />
      )}

      <div className="hotel-content">

        <h2>{hotel.hotelName}</h2>

        <p className="location">
          {hotel.city}, {hotel.country}
        </p>

        <p>{hotel.description}</p>

        <p>
          <strong>Rating:</strong> {hotel.starRating} / 5
        </p>

        <div>
          <strong>Facilities:</strong>
          <p>
            {Array.isArray(hotel.facilities)
              ? hotel.facilities.join(", ")
              : hotel.facilities || "Not specified"}
          </p>
        </div>

        <div className="linked-offers">
          <strong>Available Promotions</strong>

          {hotel.promotionalOffers?.length > 0 ? (
            hotel.promotionalOffers.map((offer) => (
              <div key={offer.id} className="mini-offer">
                {offer.offerTitle} – {offer.discountPercentage}% OFF
              </div>
            ))
          ) : (
            <p>No promotions linked</p>
          )}
        </div>

      </div>
    </div>
  );
}

export default HotelCard;