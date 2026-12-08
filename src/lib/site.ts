export const site = {
  name: "Pidos Fish Farm & Consultancy",
  phone: "+234 806 531 3613",
  wa: "2348065313613",
  address1: "Emale Road, Ugbokodo-Okpe, Warri, Delta State",
  address2:
    "No. 10 Udu-Mogbe Street, Commissioner Road, Ugbokodo-Okpe, Warri, Delta State",
};

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Why Pidos", href: "#why" },
  { label: "Contact", href: "#contact" },
];

export const waLink = (
  msg = "Hello Pidos, I would like to make an enquiry."
) => `https://wa.me/${site.wa}?text=${encodeURIComponent(msg)}`;
