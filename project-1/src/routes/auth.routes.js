const express = require("express");

const authController = require("../controllers/auth.controller")

const authRouter = express.Router();


authRouter.post("/register", authController.registerController );


/*

building a logic where user can able to login with 
1. username & password
2. email & password

*/

authRouter.post("/login", authController.loginController );


module.exports = authRouter;
