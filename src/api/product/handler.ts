import { Request, ResponseToolkit } from "@hapi/hapi";
import mongoose from "mongoose";

import {
  createProductOperation,
  getALLproductsOperations,
  getProductByIdOperation,
  updateProductOperation,
} from "../../operations/product.operation";

import { productSchema } from "../../shared/validation/Product.validation";
import fs from "fs";
import path from "path";

// -------------------- CREATE PRODUCT --------------------
export const createProduct = async (req: Request, h: ResponseToolkit) => {
  try {
    const payload: any = req.payload;
    let imagePath = "";

    if (payload.image?.hapi) {
      const file = payload.image;
      const fileName = Date.now() + "_" + file.hapi.filename;
      const uploadDir = path.join(process.cwd(), "uploads");

      if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir);

      const filePath = path.join(uploadDir, fileName);

      const chunks: Buffer[] = [];
      for await (const chunk of file) {
        chunks.push(chunk);
      }
      const buffer = Buffer.concat(chunks);

      fs.writeFileSync(filePath, buffer);
      imagePath = `/uploads/${fileName}`;
    }

    const data = {
      name: payload.name,
      description: payload.description,
      price: Number(payload.price),
      image: imagePath,
      category: payload.category,
    };

    const validated = productSchema.parse(data);
    const product = await createProductOperation(validated);

    return h.response({ message: "Product created", product }).code(201);
  } catch (err: any) {
    return h.response({ error: err.message }).code(400);
  }
};

// -------------------- GET ALL PRODUCTS --------------------
export const getALLproducts = async (req: Request, h: ResponseToolkit) => {
  try {
    const products = await getALLproductsOperations();
    return h.response(products).code(200);
  } catch (error: any) {
    return h.response({ error: error.message }).code(400);
  }
};

// -------------------- ✅ GET PRODUCT BY ID (FIXED) --------------------
export const getProductById = async (req: Request, h: ResponseToolkit) => {
  try {
    const { id } = req.params as { id: string }; // ✅ FIX

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return h.response({ error: "Invalid product ID" }).code(400);
    }

    const product = await getProductByIdOperation(id);

    if (!product) {
      return h.response({ error: "Product not found" }).code(404);
    }

    return h.response(product).code(200);
  } catch (error: any) {
    return h.response({ error: error.message }).code(400);
  }
};

// -------------------- UPDATE PRODUCT --------------------
export const updateProduct = async (req: Request, h: ResponseToolkit) => {
  try {
    const id = req.params.id;
    const payload: any = req.payload;

    let updateData: any = {
      name: payload.name,
      price: payload.price,
      category: payload.category,
      description: payload.description,
    };

    if (payload.image && payload.image.hapi) {
      const file = payload.image;
      const filename = Date.now() + "-" + file.hapi.filename;

      const uploadDir = path.join(process.cwd(), "uploads");
      fs.mkdirSync(uploadDir, { recursive: true });

      const uploadPath = path.join(uploadDir, filename);
      const fileStream = fs.createWriteStream(uploadPath);
      file.pipe(fileStream);

      updateData.image = "/uploads/" + filename;
    }

    const updated = await updateProductOperation(id, updateData);

    return h.response({
      message: "Product updated successfully",
      updated,
    });
  } catch (err: any) {
    return h.response({ error: err.message }).code(400);
  }
};
