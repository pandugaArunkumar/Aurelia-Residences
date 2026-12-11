export const floors = Array.from({ length: 12 }, (_, index) => 12 - index);

export const apartments = [
  {
    id: "a",
    type: "The Garden Home",
    beds: 2,
    baths: 2,
    area: "1,240",
    balcony: "142",
    price: "₹ 1.48 Cr",
    aspect: "Park-facing",
    availability: "Available",
  },
  {
    id: "b",
    type: "The Corner Residence",
    beds: 3,
    baths: 3,
    area: "1,860",
    balcony: "218",
    price: "₹ 2.16 Cr",
    aspect: "East corner",
    availability: "Few remaining",
  },
  {
    id: "c",
    type: "The Sky Suite",
    beds: 3,
    baths: 3,
    area: "2,120",
    balcony: "264",
    price: "₹ 2.64 Cr",
    aspect: "Panoramic views",
    availability: "Available",
  },
];
