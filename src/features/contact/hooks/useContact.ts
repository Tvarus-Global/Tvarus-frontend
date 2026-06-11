import { useMutation } from "@tanstack/react-query";
import { submitInquiry, requestQuote } from "../service/contact.service";

export const useSubmitInquiry = () => {
  return useMutation({
    mutationFn: submitInquiry,
  });
};

export const useRequestQuote = () => {
  return useMutation({
    mutationFn: requestQuote,
  });
};
