import mongoose from "mongoose";

const orderSchema = mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    orderItems: [
      {
        name: String,
        qty: Number,
        price: Number,
        image: String
      }
    ],
    totalPrice: Number
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);