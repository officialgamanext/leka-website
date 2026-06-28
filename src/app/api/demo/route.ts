import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { name, phone, service, city } = await request.json();

    if (!name || !phone || !service || !city) {
      return NextResponse.json(
        { error: "Name, phone, service, and city are required." },
        { status: 400 }
      );
    }

    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = parseInt(process.env.SMTP_PORT || "587");
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    const emailContentHtml = `
      <div style="font-family: sans-serif; line-height: 1.6; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #5f27cd; border-bottom: 2px solid #5f27cd; padding-bottom: 10px; margin-top: 0;">New Free Demo Booking</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 35%;">Client Name:</td>
            <td style="padding: 8px 0;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Phone Number:</td>
            <td style="padding: 8px 0;"><a href="tel:${phone}">${phone}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Requested Software:</td>
            <td style="padding: 8px 0; font-weight: bold; color: #5f27cd;">${service}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">City / Location:</td>
            <td style="padding: 8px 0;">${city}</td>
          </tr>
        </table>
        <p style="font-size: 0.8rem; color: #94a3b8; margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 15px; text-align: center;">
          This demo request was submitted from the global Book a Demo modal on the LEKA Website.
        </p>
      </div>
    `;

    // Fallback simulation if environment variables are not configured
    if (!user || !pass) {
      console.log("=========================================");
      console.log("📧 SIMULATING DEMO BOOKING EMAIL DISPATCH (SMTP Unconfigured)");
      console.log("To: official.gamanext@gmail.com");
      console.log(`Name: ${name}`);
      console.log(`Phone: ${phone}`);
      console.log(`Service: ${service}`);
      console.log(`City: ${city}`);
      console.log("=========================================");

      return NextResponse.json({ 
        success: true, 
        simulated: true,
        message: "Demo booking submitted (simulated on server console)." 
      });
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"${name} (LEKA Demo Booking)" <${user}>`,
      to: "official.gamanext@gmail.com",
      subject: `New LEKA Demo Booking: ${service} by ${name}`,
      text: `New Demo Booking Request:\n\nName: ${name}\nPhone: ${phone}\nSoftware/Solution: ${service}\nCity/Location: ${city}`,
      html: emailContentHtml,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error sending demo booking email:", error);
    return NextResponse.json(
      { error: error.message || "Failed to dispatch email." },
      { status: 500 }
    );
  }
}
