import Hapi from "@hapi/hapi";
import dotenv from "dotenv";
dotenv.config();
import loginRoutes from "./api/auth/login/router";
import { connectDB } from "./database/mongo";
import productRoutes from "./api/product/router";
import registerRoutes from "./api/auth/register/router"
import Inert from "@hapi/inert";
import cartRoutes from "./api/cart/router";
import { paymentRoutes } from "./api/payment/router";



const init = async () => {
  await connectDB();

  const server = Hapi.server({
    port: Number(process.env.PORT) || 5000,
   host: "0.0.0.0", // 🔥 REQUIRED FOR RENDER
    routes: {
      cors: {
    origin: ["*"],
    headers: ["Accept", "Content-Type", "Authorization"],   // <-- ADD THIS
    exposedHeaders: ["Authorization"],
    additionalHeaders: ["X-Requested-With"],
    credentials: true,
  },
},
  });
  await server.register(Inert);

  // Serve uploaded files
  server.route({
    method: "GET",
    path: "/uploads/{param*}",
    handler: {
      directory: {
        path: "uploads",
        listing: false,
      },
    },
  });

  // Register both routes
  server.route(registerRoutes);
  server.route(productRoutes);
  server.route(loginRoutes);
  server.route(cartRoutes);
  server.route(paymentRoutes);
  // server.route(productRoutes);

  await server.start();
  console.log("Server running at:", server.info.uri);
};

process.on("unhandledRejection", (err) => {
  console.log(err);
  process.exit(1);
});

init();