import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import helmet from "helmet";
import cors from   "cors";
import cookieParser from "cookie-parser";
import connectDB from './models/controllers/routes/config/db.js';
import seedAdmin from './models/controllers/routes/config/middleware/utils/adminSeeder.js';
import authRoutes from './models/controllers/routes/auth.routes.js';
import studentRoutes from "./models/controllers/routes/student.routes.js";
import teacherRoutes from "./models/controllers/routes/teacher.routes.js";
import attendanceRoutes from "./models/controllers/routes/attendance.routes.js";
import feesRoutes from "./models/controllers/routes/fee.routes.js";

dotenv.config();
const app = express();

//DB CONNECTION
connectDB()
//SEED  ADMIN
seedAdmin()

//middleLewares

app.use(express.json());
app.use (express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(cors({
  origin:process.env.FRONTEND_URL,
  credentials:true
}))

app.use(helmet())
app.use(morgan("dev"));

// Test Route

app.get("/",(req,res)=>{
  res.status(200).json({
    success:true,
    message:"server is running..."
  })       

})

// API ENDPOINTS
app.use("/api/auth",authRoutes)
app.use("/api/student",studentRoutes)
app.use("/api/teacher", teacherRoutes)
app.use("/api/attendance", attendanceRoutes)
app.use("/api/fees", feesRoutes)


const PORT= process.env.PORT || 8000

app.listen(PORT,()=>{
  console.log(`server is running on PORT ${PORT}`)
})


