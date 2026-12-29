import express from "express"
const routerAdmin = express.Router()
import restaurantController from "./constrollers/restaurant.controller"

/*restaurant */
routerAdmin.get('/', restaurantController.goHome)
routerAdmin.get('/login', restaurantController.getLogin)
    .post('/login', restaurantController.processLogin)
routerAdmin.get('/signup', restaurantController.getSignup).post("/signup", restaurantController.processSignup)
/**products */

/**user */
export default routerAdmin