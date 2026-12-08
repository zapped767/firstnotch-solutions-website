
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { isValidPhoneNumber } from "libphonenumber-js";

import {
  companyDiscoveryEmail,
  clientThankYouEmail,
  type DiscoveryCallDetails,
} from "@/lib/email/discoveryCallTemplates";

export const runtime = "nodejs";

const COMPANY_EMAIL = "info@firstnotch-solutions.com";

const SERVICES: Record<string, string> = {
  "customer-support": "Customer Support",
  "bpo-back-office": "BPO & Back Office",
  "it-services": "IT Services",
  "not-sure": "Not sure yet",
};

const START_DATES = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "3+ months",
  "Just exploring",
];

const COVERAGE_HOURS = [
  "Business hours",
  "Extended hours",
  "24/7",
  "Weekends included",
  "Not sure yet",
];

// ======================================================
// DISCOVERY CALL API
// ======================================================

export async function POST(request: Request) {
  try {
    let body;

    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { error: "Invalid request." },
        { status: 400 }
      );
    }

    if (
      !body ||
      typeof body !== "object" ||
      Array.isArray(body)
    ) {
      return NextResponse.json(
        { error: "Invalid request." },
        { status: 400 }
      );
    }

    // ==================================================
    // HONEYPOT SPAM PROTECTION
    // ==================================================

    if (body.website) {
      return NextResponse.json(
        { error: "Invalid submission." },
        { status: 400 }
      );
    }

    const clean = (value: unknown): string =>
      typeof value === "string" ? value.trim() : "";

    // ==================================================
    // FORM DATA
    // ==================================================

    const name = clean(body.name);
    const company = clean(body.company);
    const email = clean(body.email);
    const phone = clean(body.phone);
    const country = clean(body.country);
    const service = clean(body.service);
    const startDate = clean(body.startDate);
    const hours = clean(body.hours);
    const notes = clean(body.notes);

    // ==================================================
    // REQUIRED FIELD VALIDATION
    // ==================================================

    if (
      !name ||
      !company ||
      !email ||
      !phone ||
      !country ||
      !service ||
      !startDate ||
      !hours
    ) {
      return NextResponse.json(
        {
          error: "Please complete all required fields.",
        },
        { status: 400 }
      );
    }

    // ==================================================
    // FIELD LENGTH VALIDATION
    // ==================================================

    if (
      [
        name,
        company,
        country,
        service,
        startDate,
        hours,
      ].some((value) => value.length > 200) ||
      email.length > 254 ||
      phone.length > 16 ||
      notes.length > 5000
    ) {
      return NextResponse.json(
        {
          error: "One or more fields are too long.",
        },
        { status: 400 }
      );
    }

    // ==================================================
    // EMAIL VALIDATION
    // ==================================================

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        {
          error: "Please enter a valid email address.",
        },
        { status: 400 }
      );
    }

    // ==================================================
    // INTERNATIONAL PHONE VALIDATION
    // ==================================================

    if (
      !/^\+[1-9]\d{1,14}$/.test(phone) ||
      !isValidPhoneNumber(phone)
    ) {
      return NextResponse.json(
        {
          error: "Please enter a valid mobile number.",
        },
        { status: 400 }
      );
    }

    // ==================================================
    // SERVICE VALIDATION
    // ==================================================

    if (
      !Object.prototype.hasOwnProperty.call(
        SERVICES,
        service
      )
    ) {
      return NextResponse.json(
        { error: "Invalid service selected." },
        { status: 400 }
      );
    }

    if (
      !START_DATES.includes(startDate) ||
      !COVERAGE_HOURS.includes(hours)
    ) {
      return NextResponse.json(
        { error: "Invalid service requirements." },
        { status: 400 }
      );
    }

    // ==================================================
    // RESEND CONFIGURATION
    // ==================================================

    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is missing.");

      return NextResponse.json(
        {
          error: "Email service is unavailable.",
        },
        { status: 500 }
      );
    }

    const resend = new Resend(
      process.env.RESEND_API_KEY
    );

    const details: DiscoveryCallDetails = {
      name,
      company,
      email,
      phone,
      country,
      service: SERVICES[service],
      startDate,
      hours,
      notes,
    };

    // ==================================================
    // EMAIL 01 — SEND TO FIRSTNOTCH
    // ==================================================

    const { data, error } = await resend.emails.send({
      from: `FirstNotch Website <${COMPANY_EMAIL}>`,

      to: [COMPANY_EMAIL],

      replyTo: email,

      subject:
        "New Discovery Call Request | FirstNotch",

      html: companyDiscoveryEmail(details),

      text: `
NEW DISCOVERY CALL REQUEST
FirstNotch Solutions

----------------------------------------

CLIENT INFORMATION

Name: ${name}
Company: ${company}
Email: ${email}
Mobile number: ${phone}
Country: ${country}

----------------------------------------

SERVICE REQUIREMENTS

Service: ${details.service}
Preferred start: ${startDate}
Hours to cover: ${hours}

----------------------------------------

ADDITIONAL INFORMATION

${notes || "No additional information provided."}

----------------------------------------

Source: FirstNotch Solutions Website
Page: Book a Free Discovery Call

Please contact the client to arrange
a suitable discovery call.

FirstNotch Solutions
www.firstnotch-solutions.com
      `.trim(),
    });

    if (error) {
      console.error(
        "Company notification email failed:",
        error
      );

      return NextResponse.json(
        {
          error:
            "Unable to send your request. Please try again.",
        },
        { status: 502 }
      );
    }

    // ==================================================
    // EMAIL 02 — AUTOMATIC CLIENT CONFIRMATION
    // ==================================================

    let confirmationSent = false;

    try {
      const confirmation =
        await resend.emails.send({
          from: `FirstNotch Solutions <${COMPANY_EMAIL}>`,

          to: [email],

          replyTo: COMPANY_EMAIL,

          subject:
            "Thank you for reaching out | FirstNotch Solutions",

          html: clientThankYouEmail(details),

          text: `
Dear ${name.split(/\s+/)[0]},

Thank you for considering FirstNotch Solutions
as your outsourcing partner.

We have received your discovery call request.

Our team will review your requirements and
get back to you within one working day to
arrange a suitable time.

YOUR REQUEST SUMMARY

Company: ${company}
Service: ${details.service}
Preferred start: ${startDate}
Hours to cover: ${hours}
Call duration: Around 30 minutes
Call fee: Free of charge

Your call time has not yet been confirmed.

If you have any questions, simply reply
to this email.

We look forward to speaking with you.

Kind regards,
FirstNotch Solutions Team

info@firstnotch-solutions.com
www.firstnotch-solutions.com
          `.trim(),
        });

      if (confirmation.error) {
        console.error(
          "Client confirmation email failed:",
          confirmation.error
        );
      } else {
        confirmationSent = true;
      }
    } catch (confirmationError) {
      console.error(
        "Client confirmation email error:",
        confirmationError
      );
    }

    // ==================================================
    // SUCCESS RESPONSE
    //
    // Do not fail the original request if only
    // the client's confirmation email fails.
    // ==================================================

    return NextResponse.json({
      success: true,
      message:
        "Your request has been sent successfully.",
      confirmationSent,
      id: data?.id,
    });
  } catch (error) {
    console.error(
      "Discovery call API error:",
      error
    );

    return NextResponse.json(
      {
        error:
          "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}
