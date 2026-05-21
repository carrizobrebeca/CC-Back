const {Router} = require('express');
const productsRouter = require('./productsRouter');
const userRouter = require('./userRouter');


const router = Router();

router.use("/products", productsRouter);
router.use("/users", userRouter);

 module.exports = router;