import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const { name, email, phone, businessType, message } = await request.json();

    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Name, email, phone, and message are required." },
        { status: 400 }
      );
    }

    const host = process.env.SMTP_HOST || "smtp.gmail.com";
    const port = parseInt(process.env.SMTP_PORT || "587");
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    const emailContentHtml = `
      <div style="font-family: sans-serif; line-height: 1.6; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 8px;">
        <h2 style="color: #5f27cd; border-bottom: 2px solid #5f27cd; padding-bottom: 10px; margin-top: 0;">New Contact Form Inquiry</h2>
        <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
          <tr>
            <td style="padding: 8px 0; font-weight: bold; width: 30%;">Name:</td>
            <td style="padding: 8px 0;">${name}</td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Email:</td>
            <td style="padding: 8px 0;"><a href="mailto:${email}">${email}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Phone:</td>
            <td style="padding: 8px 0;"><a href="tel:${phone}">${phone}</a></td>
          </tr>
          <tr>
            <td style="padding: 8px 0; font-weight: bold;">Business Type:</td>
            <td style="padding: 8px 0;">${businessType || "Not Specified"}</td>
          </tr>
        </table>
        <div style="margin-top: 20px; padding: 15px; background-color: #f8fafc; border-radius: 6px; border-left: 4px solid #5f27cd;">
          <h4 style="margin-top: 0; margin-bottom: 8px; color: #1e293b;">Message:</h4>
          <p style="margin: 0; white-space: pre-wrap; color: #475569;">${message}</p>
        </div>
        <p style="font-size: 0.8rem; color: #94a3b8; margin-top: 30px; border-top: 1px solid #e2e8f0; padding-top: 15px; text-align: center;">
          This message was sent dynamically from the LEKA Website contact form.
        </p>
      </div>
    `;

    // Fallback simulation if environment variables are not configured
    if (!user || !pass) {
      console.log("=========================================");
      console.log("📧 SIMULATING CONTACT EMAIL DISPATCH (SMTP Unconfigured)");
      console.log("To: official.gamanext@gmail.com");
      console.log(`From: ${email}`);
      console.log(`Name: ${name}`);
      console.log(`Phone: ${phone}`);
      console.log(`Business Type: ${businessType || "N/A"}`);
      console.log(`Message: ${message}`);
      console.log("=========================================");

      return NextResponse.json({ 
        success: true, 
        simulated: true,
        message: "Demo/Contact request submitted (simulated on server console)." 
      });
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });

    await transporter.sendMail({
      from: `"${name} (LEKA Website)" <${user}>`,
      to: "official.gamanext@gmail.com",
      replyTo: email,
      subject: `New LEKA Contact Inquiry from ${name}`,
      text: `New Contact Inquiry:\n\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nBusiness Type: ${businessType}\n\nMessage:\n${message}`,
      html: emailContentHtml,
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error sending contact email:", error);
    return NextResponse.json(
      { error: error.message || "Failed to dispatch email." },
      { status: 500 }
    );
  }
}
