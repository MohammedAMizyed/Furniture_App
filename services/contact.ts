import axios from "axios"
import { ContactMessage } from "@/types/contact"

export const contactServices = {
  send: async (data: ContactMessage) => {
    const response = await axios.post<{ message: string }>("/api/contact", data)
    return response.data
  },
}
