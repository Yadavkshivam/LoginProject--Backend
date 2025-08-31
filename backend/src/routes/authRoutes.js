import { Router } from 'express';
import { requestOtp, verifyOtp, googleLogin } from '../controllers/authController.js';

const router = Router();

router.post('/request-otp', requestOtp);
router.post('/verify-otp', verifyOtp);
router.post('/google', googleLogin);

export default router;
