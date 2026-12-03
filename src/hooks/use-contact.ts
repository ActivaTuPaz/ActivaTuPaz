import { useQuery } from "@tanstack/react-query";
import {
  getContactData,
  defaultContactData,
  buildWhatsappUrl,
} from "@/lib/admin-data";

export function useContact() {
  const { data = defaultContactData } = useQuery({
    queryKey: ["contact-data"],
    queryFn: getContactData,
    placeholderData: defaultContactData,
    staleTime: 5 * 60 * 1000,
  });

  return {
    ...data,
    whatsappUrl: buildWhatsappUrl(data.whatsappNumber, data.whatsappMessage),
    getWhatsappUrl: (customMessage?: string) =>
      buildWhatsappUrl(data.whatsappNumber, customMessage ?? data.whatsappMessage),
  };
}
