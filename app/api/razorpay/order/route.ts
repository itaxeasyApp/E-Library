import Razorpay from "razorpay";
import { NextResponse } from "next/server";

const razorpay = new Razorpay({
  key_id: process.env.rzp_key_id!,
  key_secret: process.env.rzp_key_secret!,
});

export async function POST() {
  const options = {
    amount: 499 * 100,
    currency: "INR",
    receipt: "receipt_order_1",
  };

  const order = await razorpay.orders.create(options);

  return NextResponse.json(order);
}
