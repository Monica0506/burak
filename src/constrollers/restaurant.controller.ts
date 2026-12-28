import { Request, Response } from 'express';
import { T } from "../libs/types/common";
import routerAdmin from '../routerAdmin '
import MemberService from '../models/member.service';

const restaurantController: T = {};
restaurantController.goHome = (req: Request, res: Response) => {
    try {
        console.log("goHome")
        res.send("Home Page")
    } catch (err) { console.log('Error, goHome:', err) }
}

restaurantController.getLogin = (req: Request, res: Response) => {

    try {
        console.log("Login page")

        res.send("Login page")
    } catch (err) { console.log('Error, getLogin:', err) }
}

restaurantController.getSignup = (req: Request, res: Response) => {

    try {
        console.log("Signup page")
        res.send("Signup page")
    } catch (err) { console.log('Error, getSignup:', err) }
}

export default restaurantController