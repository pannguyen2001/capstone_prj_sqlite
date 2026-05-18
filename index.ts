import express from "express";
import * as path from "path";
import * as bodyParser from 'body-parser';
import * as dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import logger from '@/utils/logger';
import { sqliteConnect, sqliteClose } from "@/configs/database";
import { PORT, SQLITE_DB } from '@/configs'
import accountRoutes from "@/routers/account.routers";
import fs from 'fs'


const dbPath = path.resolve(SQLITE_DB!)

fs.mkdirSync(path.dirname(dbPath), {
  recursive: true
})

//create app
dotenv.config()
const app = express();

if (!SQLITE_DB) {
  throw new Error('SQLITE_DB is not defined')
}

//create route
//authentication : login
//authorization : sign up - role permission
// const roleRoutes=require('./routes/Role.Route');
// const authRoutes=require('./routes/Auth.Route')
// const accountRoutes=require('./routes/Account.Route');
// const adminRoutes=require('./routes/Admin.Route');
// const teacherRoutes=require('./routes/Teacher.Route');
// const parentRoutes=require('./routes/Parent.Route');
// const courseCategoryRoutes=require('./routes/CourseCategory.Route');
// const teacherAcademicRoutes=require('./routes/TeacherAcademic.Route');
// const teacherDegreeRoutes=require('./routes/TeacherDegree.Route');
// const studentRoutes=require('./routes/Student.Route');
// const courseRoutes=require('./routes/Course.Route');
// const courseStudentRoutes=require('./routes/CourseStudent.Route');
// const studentRatingRoutes=require('./routes/StudentRating.Route');
// const parentRatingRoutes=require('./routes/ParentRating.Routes');

const corsOptions = {
  origin: "https://datn-fe-sooty.vercel.app",
  credentials: true, //access-control-allow-credentials:true
  optionSuccessStatus: 200,
};

//add middleware
app.use(cors(corsOptions));
app.use(cookieParser())
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use(function (req, res, next) {
  res.header("Access-Control-Allow-Origin", "*");
  res.header('Access-Control-Allow-Credentials', "true");
  res.header("Access-Control-Allow-Headers", "Origin, X-Requested-With, Content-Type, Accept");
  next();
});

//add route
// app.use('/api/roles',roleRoutes)
// app.use('/api/auth',authRoutes)
app.use('/api/accounts',accountRoutes)
// app.use('/api/admins',adminRoutes)
// app.use('/api/teachers',teacherRoutes)
// app.use('/api/parents',parentRoutes)
// app.use('/api/courseCategories',courseCategoryRoutes)
// app.use('/api/teacherAcademics',teacherAcademicRoutes)
// app.use('/api/teacherDegrees',teacherDegreeRoutes)
// app.use('/api/students',studentRoutes)
// app.use('/api/courses',courseRoutes)
// app.use('/api/courseStudents',courseStudentRoutes)
// app.use('/api/studentRatings',studentRatingRoutes)
// app.use('/api/parentRatings',parentRatingRoutes)


const port = PORT || 8080

app.listen(port, () => logger.info("Port is open at", port))
