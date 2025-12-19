import{ServerRoute} from "@hapi/hapi";
import {registerHandler} from "./handler";
import path = require("path");
const authRoutes : ServerRoute[] = [
    {
        method : "POST",
        path :"/auth/register",
        handler : registerHandler
    }
];
export default authRoutes