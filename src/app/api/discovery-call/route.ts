import { NextResponse } from "next/server";
import { Resend } from "resend";

export const runtime = "nodejs";

const COMPANY_EMAIL = "info@firstnotch-solutions.com";

const SERVICES: Record<string, string> = {
  "customer-support": "Customer Support",
  "bpo-back-office": "BPO & Back Office",
  "it-services": "IT Services",
  "not-sure": "Not sure yet",
};

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request." },
        { status: 400 }
      );
    }

    // Honeypot spam protection
    if (body.website) {
      return NextResponse.json(
        { error: "Invalid submission." },
        { status: 400 }
      );
    }

    const clean = (value: unknown) =>
      typeof value === "string" ? value.trim() : "";

    const name = clean(body.name);
    const company = clean(body.company);
    const email = clean(body.email);
    const country = clean(body.country);
    const service = clean(body.service);
    const startDate = clean(body.startDate);
    const hours = clean(body.hours);
    const notes = clean(body.notes);

    // Required field validation
    if (
      !name ||
      !company ||
      !email ||
      !country ||
      !service ||
      !startDate ||
      !hours
    ) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Service validation
    if (!Object.hasOwn(SERVICES, service)) {
      return NextResponse.json(
        { error: "Invalid service selected." },
        { status: 400 }
      );
    }

    // Prevent excessively large submissions
    if (
      [name, company, country, startDate, hours].some(
        (value) => value.length > 200
      ) ||
      email.length > 254 ||
      notes.length > 5000
    ) {
      return NextResponse.json(
        { error: "One or more fields are too long." },
        { status: 400 }
      );
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("RESEND_API_KEY is missing.");

      return NextResponse.json(
        { error: "Email service is unavailable." },
        { status: 500 }
      );
    }

    const resend = new Resend(process.env.RESEND_API_KEY);

    const { data, error } = await resend.emails.send({
      from: `FirstNotch Website <${COMPANY_EMAIL}>`,

      to: [COMPANY_EMAIL],

      replyTo: email,

      subject: "New Discovery Call Request | FirstNotch",

      text: `
NEW DISCOVERY CALL REQUEST
FirstNotch Solutions

----------------------------------------

CLIENT INFORMATION

Name: ${name}
Company: ${company}
Email: ${email}
Country: ${country}

----------------------------------------

SERVICE REQUIREMENTS

Service: ${SERVICES[service]}
Preferred start: ${startDate}
Hours to cover: ${hours}

----------------------------------------

ADDITIONAL INFORMATION

${notes || "No additional information provided."}

----------------------------------------

Source: FirstNotch Solutions Website
Page: Book a Free Discovery Call

Please contact the customer to arrange
a suitable discovery call.

FirstNotch Solutions
www.firstnotch-solutions.com
      `.trim(),
    });

    if (error) {
      console.error("Resend email error:", error);

      return NextResponse.json(
        {
          error:
            "Unable to send your request. Please try again.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Your request has been sent successfully.",
      id: data?.id,
    });
  } catch (error) {
    console.error("Discovery call API error:", error);

    return NextResponse.json(
      {
        error: "Something went wrong. Please try again.",
      },
      { status: 500 }
    );
  }
}