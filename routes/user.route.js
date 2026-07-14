import express from "express";
import { register, login, logout, billingPlans, getBootstrapToken, getSession, test } from "../controllers/user.controller.js";

const userRouter = express.Router();

userRouter.post('/register', register);
userRouter.post('/login', login);
userRouter.post('/logout', logout);
userRouter.post('/billing/plans', billingPlans);
userRouter.post('/auth/bootstrap-token', getBootstrapToken);
userRouter.post('/session', getSession);
userRouter.get('/test', test);
// userRouter.get('/verify-email', verifyEmail);




export default userRouter