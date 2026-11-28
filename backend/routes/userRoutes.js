const express = require('express');
const {registerUser, loginUser} = require("../controllers/userController");

const uRouter = express.Router();

uRouter.post("/register", registerUser);
uRouter.post("/login", loginUser);

module.exports = uRouter;