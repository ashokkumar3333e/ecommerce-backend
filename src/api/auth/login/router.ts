import{ServerRoute} from "@hapi/hapi";

import path = require("path");
import { loginHandler } from "./handler";
const loginRoutes : ServerRoute[] = [
    {
        method : "POST",
        path :"/auth/login",
        handler : loginHandler
    }
];
export default loginRoutes