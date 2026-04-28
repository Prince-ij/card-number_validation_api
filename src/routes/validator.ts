import express from "express";
import type { Request, Response } from "express";
import {
  isValidCardNumber,
  type CardValidationResult,
} from "../services/validator.js";
import logger from "../utils/logger.js";

const router = express.Router();

interface ValidateCardRequest {
  cardNumber?: string;
}

/**
 * @openapi
 * /api/validate:
 *   post:
 *     summary: Validate a card number using Luhn algorithm
 *     description: |
 *       Validates card number format and checksum using the Luhn algorithm.
 *       Returns 200 OK for valid cards, 400 Bad Request for invalid cards.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cardNumber
 *             properties:
 *               cardNumber:
 *                 type: string
 *                 description: Card number (supports spaces and hyphens as separators)
 *                 example: "4532 1488 0343 6467"
 *                 minLength: 13
 *                 maxLength: 19
 *     responses:
 *       200:
 *         description: Card number is valid
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 cardNumber:
 *                   type: string
 *                   description:  card number
 *                   example: "4532 1488 0343 6467"
 *                 valid:
 *                   type: boolean
 *                   example: true
 *       400:
 *         description: Card number is invalid or request is malformed
 *         content:
 *           application/json:
 *             schema:
 *               oneOf:
 *                 - type: object
 *                   properties:
 *                     error:
 *                       type: string
 *                       example: "cardNumber is required and must be a string"
 *                 - type: object
 *                   properties:
 *                     cardNumber:
 *                       type: string
 *                       example: "4532 1488 0343 6467"
 *                     valid:
 *                       type: boolean
 *                       example: false
 *                     reason:
 *                       type: string
 *                       example: "failed luhn check"
 *
 */
router.post("/", (req: Request<{}, {}, ValidateCardRequest>, res: Response) => {
  try {
    const { cardNumber } = req.body;

    if (!cardNumber || typeof cardNumber !== "string") {
      logger.warn(
        "Invalid card number request: missing or invalid cardNumber field",
        {
          receivedType: typeof cardNumber,
        }
      );
      return res.status(400).json({
        error: "cardNumber is required and must be a string",
      });
    }

    const validationResult: CardValidationResult =
      isValidCardNumber(cardNumber);


    logger.info("Card validation attempt", {
      cardNumberLength: cardNumber.replace(/[\s-]+/g, "").length,
      valid: validationResult.valid,
      reason: validationResult.reason,
    });

    if (validationResult.valid) {
      return res.status(200).json({
        cardNumber: cardNumber,
        valid: true,
      });
    } else {
      return res.status(400).json({
        cardNumber: cardNumber,
        valid: false,
        reason: validationResult.reason,
      });
    }
  } catch (error) {
    logger.error("Unexpected error in card validation", {
      error: error instanceof Error ? error.message : String(error),
      stack: error instanceof Error ? error.stack : undefined,
    });
    return res.status(500).json({
      error: "Internal server error during validation",
    });
  }
});


export default router;
