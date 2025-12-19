import { Request, ResponseToolkit } from "@hapi/hapi";
import { registerOperation } from "../../../operations/auth.operations";
import { registerSchema } from "../../../shared/validation/user.validation";

export const registerHandler = async (req: Request, h: ResponseToolkit) => {
  const parsed = registerSchema.safeParse(req.payload);

  if (!parsed.success) {
    return h
      .response({ success: false, errors: parsed.error })
      .code(400);
  }

  const result = await registerOperation(parsed.data);
  return h.response(result).code(result.success ? 201 : 400);
};