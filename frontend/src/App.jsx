import { useEffect, useState } from "react";

import { fetchHotels, fetchPromotions } from "./services/api";

import HotelCard from "./components/HotelCard";
import OfferCard from "./components/OfferCard";
import PromotionForm from "./components/PromotionForm";

import "./App.css";

function App() {
  const [hotels, setHotels] = useState([]);
  const [promotions, setPromotions] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

   async function handlePromotionCreated() {
    const updatedPromotions = await fetchPromotions();
    setPromotions(updatedPromotions);
  }

  

  useEffect(() => {
    async function loadContent() {
      try {
        setLoading(true);
        setError("");

        const [hotelData, promotionData] = await Promise.all([
          fetchHotels(),
          fetchPromotions()
        ]);

        setHotels(hotelData);
        setPromotions(promotionData);

      } catch (err) {
        setError(err.message);

      } finally {
        setLoading(false);
      }
    }

    loadContent();
  }, []);

  if (loading) {
    return <h2 className="status">Loading hotel content...</h2>;
  }

  if (error) {
    return <h2 className="error">Error: {error}</h2>;
  }

  return (
    <div className="app">

      <header className="header">
        <h1>Global Hotel Collection</h1>
        <p>Discover hotels and exclusive promotional offers</p>
      </header>

      <main className="container">

        <section>
          <h2>Our Hotels</h2>

          <div className="hotel-grid">
            {hotels.length > 0 ? (
              hotels.map((hotel) => (
                <HotelCard
                  key={hotel.id}
                  hotel={hotel}
                />
              ))
            ) : (
              <p>No hotels available.</p>
            )}
          </div>
        </section>

        

        <section className="promotions-section">
          <h2>Exclusive Promotions</h2>

          <div className="offer-grid">
            {promotions.length > 0 ? (
              promotions.map((offer) => (
                <OfferCard
                  key={offer.id}
                  offer={offer}
                />
              ))
            ) : (
              <p>No promotions available.</p>
            )}
          </div>
        </section>

       {/* Adding section to create promotions */}
        <section className="promotion-management">
          <PromotionForm
            onPromotionCreated={handlePromotionCreated}
          />
        </section>

      </main>

      <footer>
        <p>Powered by React, Node.js, Express and Contentful CMS</p>
      </footer>

    </div>
  );
}

export default App;