import { authServices } from "@/services/auth"
import { ForgotPassword } from "@/types/auth"
import { useMutation } from "@tanstack/react-query"

export const useForgotPassword = () => {
  return useMutation({
    mutationFn: (data: ForgotPassword) => authServices.forgotPassword(data),
  })
}
