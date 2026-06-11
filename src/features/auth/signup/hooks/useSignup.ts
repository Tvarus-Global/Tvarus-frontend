import { useMutation } from "@tanstack/react-query";
import { signup } from "../service/signup.service";
import type { SignupPayload, SignupResult } from "../service/signup.service";

export const useSignup = () => {
  return useMutation<SignupResult, Error, SignupPayload>({
    mutationFn: signup,
  });
};
