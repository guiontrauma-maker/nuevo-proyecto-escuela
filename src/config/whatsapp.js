
export const WHATSAPP_NUMBER = "5574542853";

export const getWhatsAppLink = (message = "Hola, me gustaría recibir orientación sobre mi situación.") => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};
