import { Router } from "express";
import {login} from "../controllers/Auth.js";
import { signup } from "../controllers/signup.js";
import { verifyOtp } from "../controllers/verifyOtp.js";
import { logout } from "../controllers/Auth.js";
// import todolists from "../model/Auth.js";


const router = Router();

router.post("/login", login);
router.post("/signup", signup);
router.post("/verify-otp",verifyOtp);
router.get("/logout", logout);
router.get("/check-api",(req,res)=>{
    return res.json({message:"Server is working..."});
}); 

// router.get("/get-task", async (req, res) => {
//     const {task} = req.body;
//     try{
//         console.log(task)
//         const getTask =  await todolists.create({task : task});
//         if(!getTask){
//             return res.status(400).json({success: false, message: "Task is required."});
//         }
//         return res.status(200).json({success: true, message: "Done sapriiiii."});

//     }
//     catch(error){
//         console.log(error);
//         return res.status(500).json({success: false, message: "Internal Server Error."});
//     }
    
// });

export default router;