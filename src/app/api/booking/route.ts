import { sendBookingNotificationEmail } from "@/lib/email";
import { isValidBookingPackage } from "@/lib/booking-packages";
import {
  BOOKING_SESSION_LABEL,
  isValidBookingSession,
} from "@/lib/booking-session";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      fullName,
      phone,
      package: selectedPackage,
      email,
      session,
      bookingDate,
    } = body;

    // Field 1: Full Name — Required
    if (
      !fullName ||
      typeof fullName !== "string" ||
      fullName.trim().length < 2
    ) {
      return Response.json(
        {
          success: false,
          error: "Please enter your full name (minimum 2 characters).",
        },
        { status: 400 }
      );
    }

    // Field 2: Phone Number — Required, with Indian country code (+91) support
    if (!phone || typeof phone !== "string") {
      return Response.json(
        {
          success: false,
          error: "Please enter a valid phone number.",
        },
        { status: 400 }
      );
    }
    const cleanDigits = phone.replace(/\D/g, "");
    // Standard Indian phone number: 10 digits (starting with 6, 7, 8, or 9) or 12 digits (with 91 prefix)
    const isValidIndianNumber =
      cleanDigits.length === 10
        ? /^[6-9]\d{9}$/.test(cleanDigits)
        : cleanDigits.length === 12 && cleanDigits.startsWith("91")
        ? /^91[6-9]\d{9}$/.test(cleanDigits)
        : false;

    if (!isValidIndianNumber) {
      return Response.json(
        {
          success: false,
          error:
            "Please enter a valid 10-digit Indian mobile number (e.g., +91 98765 43210).",
        },
        { status: 400 }
      );
    }

    // Standardize phone format with +91 prefix
    const standardPhone =
      cleanDigits.length === 10
        ? `+91 ${cleanDigits.slice(0, 5)} ${cleanDigits.slice(5)}`
        : `+91 ${cleanDigits.slice(2, 7)} ${cleanDigits.slice(7)}`;

    // Field 3: Package — Strictly allow only the three approved scuba packages (₹1,999, ₹3,500, ₹4,500)
    if (!isValidBookingPackage(selectedPackage)) {
      return Response.json(
        {
          success: false,
          error:
            "Please select a valid scuba package (₹1,999, ₹3,500, or ₹4,500 option).",
        },
        { status: 400 }
      );
    }

    // Field 4: Email ID — Required, with email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (
      !email ||
      typeof email !== "string" ||
      !emailRegex.test(email.trim())
    ) {
      return Response.json(
        {
          success: false,
          error: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // Field 5: Session — Accept only canonical Morning reporting window
    if (!isValidBookingSession(session)) {
      return Response.json(
        {
          success: false,
          error: `Only the ${BOOKING_SESSION_LABEL} session is available.`,
        },
        { status: 400 }
      );
    }

    // Field 6: Date of Booking — Required date picker that prevents past dates
    if (!bookingDate || typeof bookingDate !== "string") {
      return Response.json(
        {
          success: false,
          error: "Please select your preferred date of booking.",
        },
        { status: 400 }
      );
    }

    // Prevent past dates in Asia/Kolkata timezone
    const todayStr = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Kolkata",
    }).format(new Date()); // YYYY-MM-DD in IST

    if (bookingDate < todayStr) {
      return Response.json(
        {
          success: false,
          error: "Booking date cannot be in the past. Please select today or a future date.",
        },
        { status: 400 }
      );
    }

    // Submission timestamp in IST
    const submissionTimestamp = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      dateStyle: "full",
      timeStyle: "medium",
    }).format(new Date());

    // Send email notification to configured website owner
    const emailResult = await sendBookingNotificationEmail({
      fullName: fullName.trim(),
      phone: standardPhone,
      package: selectedPackage.trim(),
      email: email.trim().toLowerCase(),
      session: session.trim(),
      bookingDate: bookingDate.trim(),
      submittedAt: submissionTimestamp,
    });

    if (!emailResult.delivered) {
      console.warn(
        `[Booking API] ⚠️ Email was NOT sent! Provider: ${emailResult.provider}. Reason: ${
          emailResult.error || emailResult.note || "RESEND_API_KEY is not configured in .env.local"
        }`
      );
    }

    return Response.json(
      {
        success: true,
        message:
          "Booking enquiry submitted successfully. Our certified dive coordinator will contact you shortly.",
        booking: {
          fullName: fullName.trim(),
          phone: standardPhone,
          package: selectedPackage.trim(),
          email: email.trim().toLowerCase(),
          session: session.trim(),
          bookingDate: bookingDate.trim(),
          submittedAt: submissionTimestamp,
        },
        emailDelivered: emailResult.delivered,
        provider: emailResult.provider,
        messageId: emailResult.messageId,
        recipient: emailResult.recipient,
        needsApiKey: emailResult.needsApiKey || false,
        emailError: emailResult.error,
        customerConfirmationSent: emailResult.customerConfirmationSent || false,
        note: emailResult.note,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Booking API error:", error);
    return Response.json(
      {
        success: false,
        error:
          "An unexpected server error occurred while processing your booking. Please call our Murudeshwar dive desk directly at +91 74063 29777.",
      },
      { status: 500 }
    );
  }
}
