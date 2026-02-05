
export const CLINIC_NAME = "POLIKLINIK NUR FATIMAH";
export const PHONE_NUMBER = "+60123456789"; // Placeholder
export const WHATSAPP_NUMBER = "60123456789"; // Use 60 format for wa.me
export const ADDRESS = "No. 12, Jalan Utama 1, Seksyen 7, 40000 Shah Alam, Selangor, Malaysia";
export const MAP_URL = "https://www.google.com/maps/search/?api=1&query=Shah+Alam+Selangor+Malaysia";
export const EMAIL = "contact@nurfatimah.com.my";

export const OPERATING_HOURS = [
  { day: "Monday", hours: "8:00 AM - 10:00 PM" },
  { day: "Tuesday", hours: "8:00 AM - 10:00 PM" },
  { day: "Wednesday", hours: "8:00 AM - 10:00 PM" },
  { day: "Thursday", hours: "8:00 AM - 10:00 PM" },
  { day: "Friday", hours: "8:00 AM - 10:00 PM" },
  { day: "Saturday", hours: "9:00 AM - 9:00 PM" },
  { day: "Sunday", hours: "9:00 AM - 5:00 PM" },
  { day: "Public Holidays", hours: "Closed / On Call" },
];

export const WHATSAPP_APPOINTMENT_MSG = "Hi POLIKLINIK NUR FATIMAH, I would like to book an appointment. Please assist.";
export const WHATSAPP_PANEL_MSG = "Hi POLIKLINIK NUR FATIMAH, I would like to enquire about panel clinic services.";

export const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
