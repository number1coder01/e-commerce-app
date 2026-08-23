import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
        },
        quantity: Number,
        price: Number,
      },
    ],

    address: {
      fullName: String,
      phone: String,
      addressLine: String,
      city: String,
      state: String,
      pincode: String,
    },

    totalAmount: Number,

    paymentMethod: {
      type: String,
      default: "Cash On Delivery", 
    },

    razorpayOrderId: {
      type: String,
    },

    razorpayPaymentId: {
      type: String,
    },

    status: {
      type: String,
      default: "Placed", // Can be 'Placed', 'Pending Payment', 'Paid', 'Shipped', 'Delivered'
    },
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
