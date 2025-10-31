import { Router } from "express";
import { isAuthenticated } from "../../Middlewares/auth.middleware";
import chatService from "./chat.service";

export const router = Router()
router.get('/userid',isAuthenticated,chatService.getChat)





export default router