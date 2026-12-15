import express from "express";
import { createAndPublishPromotion } from "../services/promotionManagementService.js";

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

// POST /api/promotions

router.post("/promotions", async (req, res) => {
  try {
    const {
      offerTitle,
      offerDescription,
      discountPercentage,
      validUntil,
      offerCode
    } = req.body;

    // Basic validation
    if (
      !offerTitle?.trim() ||
      !offerDescription?.trim() ||
      discountPercentage === undefined ||
      discountPercentage === "" ||
      !validUntil ||
      !offerCode?.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "All promotional offer fields are required."
      });
    }

    const discount = Number(discountPercentage);

    if (!Number.isFinite(discount) || discount <= 0 || discount > 100) {
      return res.status(400).json({
        success: false,
        message: "Discount must be a number between 1 and 100."
      });
    }

    if (Number.isNaN(Date.parse(validUntil))) {
      return res.status(400).json({
        success: false,
        message: "Please provide a valid offer expiry date."
      });
    }

    // Create and publish in Contentful
    const newPromotion = await createAndPublishPromotion({
      offerTitle: offerTitle.trim(),
      offerDescription: offerDescription.trim(),
      discountPercentage: discount,
      validUntil,
      offerCode: offerCode.trim()
    });

    return res.status(201).json({
      success: true,
      message: "Promotional offer created and published successfully.",
      data: newPromotion
    });

  } catch (error) {
    console.error("Promotion creation failed:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to create and publish promotional offer.",
      details: error.message
    });
  }
});


export default router;