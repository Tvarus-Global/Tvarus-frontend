import { useMutation } from "@tanstack/react-query";
import { forgotPassword } from "../service/forgot-password.service";
import type { ForgotPasswordPayload, ForgotPasswordResponse } from "../types";

export const useForgotPassword = () => {
  return useMutation<ForgotPasswordResponse, Error, ForgotPasswordPayload>({
    mutationFn: forgotPassword,
  });
};
