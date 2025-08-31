import User from '../models/User.js';
import { createAndSendOtp, verifyOtp as verifyOtpCode } from '../utils/sendOtp.js';
import { generateToken } from '../utils/generateToken.js';


// 1) Request OTP
export async function requestOtp(req, res) {
try {
const { email } = req.body;
if (!email) return res.status(400).json({ message: 'Email is required' });
createAndSendOtp(email.toLowerCase());
return res.json({ message: 'OTP sent to email (check server console for demo)' });
} catch (e) {
return res.status(500).json({ message: 'Failed to send OTP' });
}
}


// 2) Verify OTP (Signup/Login combined)
export async function verifyOtp(req, res) {
try {
const { email, otp, name } = req.body;
if (!email || !otp) return res.status(400).json({ message: 'Email and OTP required' });


const ok = verifyOtpCode(email.toLowerCase(), otp);
if (!ok) return res.status(400).json({ message: 'Invalid or expired OTP' });


let user = await User.findOne({ email: email.toLowerCase() });
if (!user) {
user = await User.create({ email: email.toLowerCase(), name: name || 'User' });
}


const token = generateToken(user);
return res.json({
token,
user: { id: user._id, email: user.email, name: user.name }
});
} catch (e) {
console.error(e);
return res.status(500).json({ message: 'Failed to verify OTP' });
}
}


// (Optional) Google OAuth placeholders (implement if required)
export async function googleLogin(req, res) {
return res.status(501).json({ message: 'Google OAuth not implemented in this demo' });
}