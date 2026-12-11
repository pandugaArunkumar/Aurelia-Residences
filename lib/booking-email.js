const defaultBookingEmail = "akyadav901075508@gmail.com";

export function createViewingEmailUrl(
  values,
  recipient = process.env.NEXT_PUBLIC_BOOKING_EMAIL || defaultBookingEmail,
) {
  const subject = `Private viewing request from ${values.name}`;
  const body = [
    "Hello Aurelia Residences,",
    "",
    "I would like to arrange a private viewing.",
    "",
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    `Phone: ${values.phone}`,
    `Preferred date: ${values.preferredDate || "Flexible"}`,
    `Message: ${values.message.trim() || "No additional message."}`,
  ].join("\r\n");

  const query = `subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  return `mailto:${recipient}?${query}`;
}
