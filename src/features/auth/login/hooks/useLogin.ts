import { useMutation } from "@tanstack/react-query";
import { login } from "../service/login.service";
import type { LoginPayload, LoginResult } from "../service/login.service";

export const useLogin = () => {
  return useMutation<LoginResult, Error, LoginPayload>({
    mutationFn: login,
  });
};
