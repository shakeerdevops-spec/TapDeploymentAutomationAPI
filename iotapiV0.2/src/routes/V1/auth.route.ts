import { forgotPasswordSchema, loginSchema, resetPasswordScheme, verifyOtpScheme } from '@src/validators';

import AuthController from '@src/controllers/V1/auth.controller';
import { Router } from 'express';
import { authCheck } from '@src/middlewares/authenticationMiddleware';
import { validateRequest } from '@src/middlewares';

const router = Router();
const authController = new AuthController();

/**
 * @swagger
 *  /login:
 *   post:
 *     summary: login user
 *     description: This endpoint is for user login.
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/loginSchema'
 *     responses:
 *       201:
 *         description: Logged in successfully
 *       404:
 *         description: Invalid user
 */
router.post('/login', validateRequest(loginSchema), authController.login);

/**
 * @swagger
 *  /logout:
 *   post:
 *     summary: logout user
 *     description: This endpoint is for user logout.
 *     tags:
 *       - Auth
 *     responses:
 *       201:
 *         description: Logged out successfully.
 *       404:
 *         description: Invalid user
 */
router.get('/logout', authCheck, authController.logout);

/**
 * @swagger
 *  /forgotPassword:
 *   post:
 *     summary: forgot password endpoint
 *     description: This endpoint is to recover forgot password using mail.
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/forgotPasswordSchema'
 *     responses:
 *       201:
 *         description: Recovery OTP sent on provided email address.
 *       404:
 *         description: No user found
 */
router.post('/forgotPassword', validateRequest(forgotPasswordSchema), authController.forgotPassword);

/**
 * @swagger
 *  /resetPassword:
 *   post:
 *     summary: reset password endpoint
 *     description: This endpoint is to reset password.
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/resetPasswordScheme'
 *     responses:
 *       201:
 *         description: Password updated successfully
 *       404:
 *         description: No user found
 */
router.post('/resetPassword', validateRequest(resetPasswordScheme), authController.resetPassword);
/**
 * @swagger
 *  /verifyOtp:
 *   post:
 *     summary: verifyOtp  endpoint
 *     description: This endpoint is to verifyOtp.
 *     tags:
 *       - Auth
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/verifyOtpScheme'
 *     responses:
 *       201:
 *         description: Otp verified successfully
 *       404:
 *         description: No user found
 */
router.post('/verifyOtp', validateRequest(verifyOtpScheme), authController.verifyOtp);

export default router;
