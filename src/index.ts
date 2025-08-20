import "dotenv/config";
import express, { NextFunction, Request, Response } from "express";
import cors from "cors";
import { Env } from "./config/env.config";
import { HTTPSTATUS } from "./config/http.config";
import { errorHandler } from "./middlewares/errorHandler.middleware";




const app = express();
const BASE_PATH = Env.BASE_PATH;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: Env.FRONTEND_ORIGIN,
    credentials: true,
  })
);

app.get("/", (req: Request, res: Response, next: NextFunction) => {
  res.status(HTTPSTATUS.OK).json({
    message: "Welcome to Gomycode Brick Red Wraiths",
  });
});


app.use(errorHandler);
app.listen(Env.PORT, async () => {


//   if (Env.NODE_ENV === "development") {
    
//   }

  console.log(`Server is running on port ${Env.PORT} in ${Env.NODE_ENV} mode`);
});