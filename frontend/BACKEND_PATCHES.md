# ToolShare backend follow-up patches

The frontend is wired to the deployed API. Two small backend additions are recommended so the owner experience can show confirmed payments and renters receive a payment notification. These are not included in this frontend ZIP because they belong in the separate `toolshare-backend` repository.

## 1. Return payment status with incoming bookings

In `services/bookingService.js`, replace the current `getIncomingBookings` implementation with:

```js
const getIncomingBookings = async (userId) => {
  const bookings = await Booking.find({ ownerId: userId }).sort({ createdAt: -1 }).lean();
  const bookingIds = bookings.map((booking) => booking._id);

  const paidPayments = await Payment.find({
    bookingId: { $in: bookingIds },
    status: "paid",
  }).select("bookingId").lean();

  const paidBookingIds = new Set(
    paidPayments.map((payment) => payment.bookingId.toString()),
  );

  return bookings.map((booking) => ({
    ...booking,
    paymentStatus: paidBookingIds.has(booking._id.toString()) ? "paid" : "unpaid",
  }));
};
```

`Payment` is already imported at the top of the current booking service. The frontend already reads the optional `paymentStatus` field. This is needed because `/payments/mine` only returns the authenticated renter's payments; it cannot tell a tool owner whether a renter has paid.

## 2. Create a notification after a successful Paymob webhook

In `services/paymentService.js`, add this import near the other service imports:

```js
const { createNotification } = require("./notificationService");
```

Inside `handlePaymobWebhook`, immediately after `await payment.save();` (the final save near the end of the webhook handler), add:

```js
if (payment.status === "paid") {
  try {
    await createNotification(
      payment.renterId,
      "Payment Successful",
      "Your ToolShare booking payment was successful",
      "payment",
      payment.bookingId.toString(),
    );
  } catch (error) {
    console.error("Failed to create payment notification:", error);
  }
}
```

The notification is created only after the verified webhook has updated the payment record. Do not create a paid notification from the frontend redirect, because the redirect itself is not proof of payment.

## 3. Paymob environment variables

Set these in the backend deployment, not the frontend:

```env
PAYMOB_NOTIFICATION_URL=https://toolshare-backend.vercel.app/payments/webhook
PAYMOB_REDIRECTION_URL=https://YOUR-FRONTEND-DOMAIN/my-bookings
```

Keep all Paymob secret keys on the backend and use the test-mode credentials during development.
