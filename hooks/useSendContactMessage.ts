import { contactServices } from "@/services/contact"
import { ContactMessage } from "@/types/contact"
import { useMutation } from "@tanstack/react-query"

export const useSendContactMessage = () => {
  return useMutation({
    mutationFn: (data: ContactMessage) => contactServices.send(data),
  })
}
