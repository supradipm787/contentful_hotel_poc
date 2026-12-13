function OfferCard({ offer }) {
  return (
    <div className="offer-card">

      <div className="discount">
        {offer.discountPercentage}% OFF
      </div>

      <h3>{offer.offerTitle}</h3>

      <p>{offer.offerDescription}</p>

      <p>
        <strong>Offer Code:</strong>{" "}
        {offer.offerCode || "Not available"}
      </p>

      <p>
        <strong>Valid Until:</strong>{" "}
        {offer.validUntil
          ? new Date(offer.validUntil).toLocaleDateString()
          : "Not specified"}
      </p>

    </div>
  );
}

export default OfferCard;