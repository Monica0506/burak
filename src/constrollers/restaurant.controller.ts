import { Request, Response } from 'express';
import { T } from "../libs/types/common";
import routerAdmin from '../route-admin ';
import MemberService from "../models/member.service";
import { LoginInput, MemberInput } from '../libs/types/member';
import { MemberType } from '../libs/types/enums/member.enum';


const restaurantController: T = {};
restaurantController.goHome = (req: Request, res: Response) => {
    try {
        console.log("goHome")
        res.send("Home Page")
    } catch (err) { console.log('Error, goHome:', err) }
}


restaurantController.getSignup = (req: Request, res: Response) => {

    try {
        console.log("Signup page")
        res.send("Signup page")
    } catch (err) { console.log('Error, getSignup:', err) }
}



restaurantController.getLogin = (req: Request, res: Response) => {

    try {
        console.log("Login page")

        res.send("Login page")
    } catch (err) { console.log('Error, getLogin:', err) }
}


restaurantController.processSignup = async (req: Request, res: Response) => {

    try {
        console.log("processSignup page")
        console.log("body:", req.body)

        const newMember: MemberInput = req.body
        newMember.memberType = MemberType.RESTAURANT

        const memberService = new MemberService();



        const result = await memberService.processSignup(newMember)
        res.send(result)
    } catch (err) {
        console.log('Error, processSignup:', err)
        res.send(err)
    }
}





restaurantController.processLogin = async (req: Request, res: Response) => {

    try {
        console.log("processLogin")
        console.log("body:", req.body)
        const input: LoginInput = req.body

        const memberService = new MemberService()
        const result = await memberService.processLogin(input)

        res.send(result)

    } catch (err) {
        console.log('Error, :processLogin', err)
        res.send(err)
    }
}





export default restaurantController