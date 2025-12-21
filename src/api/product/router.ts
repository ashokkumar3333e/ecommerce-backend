import { ServerRoute } from "@hapi/hapi";
import {
  createProduct,
  getALLproducts,
  getProductById,
  updateProduct,
} from "./handler";

const productRoutes: ServerRoute[] = [
  {
    method: "POST",
    path: "/products",
    options: {
      payload: {
        output: "stream",
        parse: true,
        multipart: true,
        maxBytes: 10 * 1024 * 1024,
        allow: "multipart/form-data",
      },
    },
    handler: createProduct,
  },
  {
    method: "GET",
    path: "/products",
    handler: getALLproducts,
  },
  {
    method: "GET",
    path: "/products/{id}",   // ✅ FIXED
    handler: getProductById,
  },
  {
    method: "PUT",           // ✅ FIXED
    path: "/products/{id}",
    options: {
      payload: {
        output: "stream",
        parse: true,
        multipart: true,
        maxBytes: 20 * 1024 * 1024,
        allow: "multipart/form-data",
      },
    },
    handler: updateProduct,
  },
];

export default productRoutes;
