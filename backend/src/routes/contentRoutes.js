import express from "express";
import {
  getHotels,
  getPromotions
} from "../services/contentServices.js";

const router = express.Router();

// GET /api/hotels
router.get("/hotels", async (req, res) => {
  try {
    const hotels = await getHotels();

    res.status(200).json({
      success: true,
      count: hotels.length,
      data: hotels
    });
  } catch (error) {
    console.error("Hotel retrieval failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve hotels"
    });
  }
});

// GET /api/promotions
router.get("/promotions", async (req, res) => {
  try {
    const promotions = await getPromotions();

    res.status(200).json({
      success: true,
      count: promotions.length,
      data: promotions
    });
  } catch (error) {
    console.error("Promotion retrieval failed:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to retrieve promotions"
    });
  }
});

export default router;