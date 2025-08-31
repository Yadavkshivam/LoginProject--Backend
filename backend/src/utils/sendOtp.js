import nodemailer from "nodemailer";

const otpStore = new Map();

function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

export async function createAndSendOtp(email) {
  const code = generateCode();
  const expiresAt = Date.now() + 5 * 60 * 1000;
  otpStore.set(email, { code, expiresAt });

  console.log(`📧 OTP for ${email}: ${code} (valid 5 minutes)`);

  const transporter = nodemailer.createTransport({
    host: "smtp.ethereal.email",
    port: 587,
    auth: {
      user: "marques.schuppe7@ethereal.email",
      pass: "SsqK94WDqXTmqjaUHu",
    },
  });

  let info = await transporter.sendMail({
    from: `"My App" <${"marques.schuppe7@ethereal.email"}>`,
    to: email,
    subject: "Your OTP Code",
    text: `Your OTP is ${code}. It is valid for 5 minutes.`,
    html: `<p>Your OTP is <b>${code}</b>. It is valid for 5 minutes.</p>`,
  });

  console.log("Message sent: %s", info.messageId);
  console.log(" Preview URL: %s", nodemailer.getTestMessageUrl(info));
}

export function verifyOtp(email, code) {
  const record = otpStore.get(email);
  if (!record) return false;

  const isValid = record.code === code && Date.now() < record.expiresAt;

  if (isValid) otpStore.delete(email);

  return isValid;
}
