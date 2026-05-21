const { Router } = require("express");
const {
  postUserHandler,
  getUserHandler,
} = require("../Handlers/userHandler");

const userRouter = Router();

userRouter.get("/", getUserHandler);

userRouter.post("/", postUserHandler);

module.exports = userRouter;