import express from "express";



import { loginUser,logoutUser,testMail }  from"../auth.controller.js";



const router=express.Router();

router.post("/login",loginUser)
router.get("/logout",logoutUser)
router.post("/test-mail",testMail);

export default router;




