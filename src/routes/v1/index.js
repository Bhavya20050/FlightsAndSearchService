//yhaan multiple routes honge like /home /home/about /home/contact etc. so we will create a index.js file in routes folder and then we will import all the routes in this file and then we will export this file to app.js
const express=require("express");
const cityController=require("../../controllers/city-controller");

const router=express.Router();

router.post("/city", cityController.create);
router.delete("/city/:id",cityController.destroy);
router.get("/city/:id",cityController.get);
router.get("/city",cityController.getAll);
router.patch("/city/:id",cityController.update);

module.exports=router; 