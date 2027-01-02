import express from "express"
const router = express.Router()
import memberController from "./constrollers/member.controller"


router.post('/login', memberController.login)
router.post("/signup", memberController.signup)
/**products */

export default router