// import Razorpay from "razorpay";
// import { NextResponse } from "next/server";

// const razorpay = new Razorpay({
//   key_id: process.env.rzp_key_id!,
//   key_secret: process.env.rzp_key_secret!,
// });

// export async function POST() {
//   const options = {
//     amount: 499 * 100,
//     currency: "INR",
//     receipt: "receipt_order_1",
//   };

//   const order = await razorpay.orders.create(options);

//   return NextResponse.json(order);
// }
import Razorpay from "razorpay";
import { NextResponse } from "next/server";

export const runtime = "nodejs"; // important for Next.js server

export async function POST() {
  try {

    const key_id = process.env.RAZORPAY_KEY_ID;
    const key_secret = process.env.RAZORPAY_KEY_SECRET;

    if (!key_id || !key_secret) {
      return NextResponse.json(
        { error: "Razorpay keys missing in .env" },
        { status: 500 }
      );
    }

    const razorpay = new Razorpay({
      key_id,
      key_secret,
    });

    const options = {
      amount: 499 * 100,
      currency: "INR",
      receipt: "receipt_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);

    return NextResponse.json(order);

  } catch (error) {

    console.error("Razorpay order error:", error);

    return NextResponse.json(
      { error: "Order creation failed" },
      { status: 500 }
    );
  }
}