import Booking from "../models/booking.js";
import { sendBookingEmail } from "../services/emailService.js";

export const createBooking = async (req, res) => {
  try {
    const booking = await Booking.create(req.body);

    // ✅ Send confirmation email
    await sendBookingEmail(booking);

    res.status(201).json({
      success: true,
      message: "Booking saved & notification sent",
      booking,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Booking failed",
    });
  }
};
