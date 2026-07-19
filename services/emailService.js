import nodemailer from "nodemailer";

export const sendBookingEmail = async (booking) => {
//   const transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS,
//     },
//   });
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // ✅ MUST be false for 587
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});


  const mailOptions = {
    from: `"Wellness Connect 🌿" <${process.env.EMAIL_USER}>`,
    to: booking.email,
    subject: "Booking Confirmed ✅",
    html: `
      <h2>Booking Confirmed</h2>
      <p>Hello <strong>${booking.name}</strong>,</p>

      <p>Your wellness booking has been successfully confirmed.</p>

      <ul>
        <li><strong>Service:</strong> ${booking.service}</li>
        <li><strong>Package:</strong> ${booking.package}</li>
        <li><strong>Date:</strong> ${booking.dateTime}</li>
        <li><strong>Amount Paid:</strong> ₦${booking.price.toLocaleString()}</li>
      </ul>

      <p>We look forward to serving you 🌿</p>
      <p><strong>Wellness Connect Team</strong></p>
    `,
  };

  await transporter.sendMail(mailOptions);
};
