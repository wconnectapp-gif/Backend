import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema(
  {
    service: String,
    package: String,
    price: Number,

    name: String,
    email: String,
    phone: String,
    dateTime: String,
    notes: String,

    paymentMethod: String,
    paymentRef: String,
    status: {
      type: String,
      enum: ["success", "failed"],
      default: "success",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Booking", bookingSchema);
