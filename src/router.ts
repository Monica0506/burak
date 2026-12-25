import express from "express"
const router = express.Router()
import memberController from "./constrollers/member.controller"


router.get('/', memberController.goHome)


router.get('/login', memberController.getLogin)

router.get('/signup', memberController.getSignup)

export default router