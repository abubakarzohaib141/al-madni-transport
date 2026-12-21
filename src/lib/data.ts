
export const imageSources = {
  stariaFleet: "/fleet/hyundai-staria-edited.webp",
  madinah:
    "https://images.pexels.com/photos/20277839/pexels-photo-20277839.jpeg",

  makkah:
    "https://images.pexels.com/photos/26436662/pexels-photo-26436662.jpeg",

  staria:
    "https://images.pexels.com/photos/24536588/pexels-photo-24536588.jpeg?auto=compress&cs=tinysrgb&w=2400",

  ziyarat:
    "https://images.pexels.com/photos/12607980/pexels-photo-12607980.jpeg",

  quba:
    "https://images.pexels.com/photos/35016971/pexels-photo-35016971.jpeg",

  malaika:
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQcQ4mFj4avSGn_gnBa1XnCLc1TBLMQYYN98qqZTx2qmx0W5_PDh0tFEI&s=10",

  hyundai:
    "https://www.hyundai.com/eu/en/models/new-staria-hybrid.thumb.800.480.png?ck=1747997643",
};

export const fleet = [
  {
    name: "Hyundai Starex",
    detail: "A practical option for family transfers.",
    category: "Family vehicle",
    seats: "11",
    image: "/fleet/hyundai-starex.webp",
    imagePosition: "center",
  },
  {
    name: "Hyundai Staria",
    detail: "A contemporary option for private journeys.",
    category: "Premium van",
    seats: "7",
    image: imageSources.stariaFleet,
    imagePosition: "center",
  },
  {
    name: "Toyota Hiace",
    detail: "Flexible seating for families and groups.",
    category: "Group vehicle",
    seats: "11",
    image: "/fleet/toyota-hiace-edited.webp",
    imagePosition: "center",
  },
  {
    name: "Toyota Coaster",
    detail: "For larger groups travelling together.",
    category: "Mini coach",
    seats: "26",
    image: "/fleet/toyota-coaster.webp",
    imagePosition: "center",
  },
  {
    name: "Toyota Camry",
    detail: "A sedan option for smaller parties.",
    category: "Private sedan",
    seats: "4",
    image: "/fleet/toyota-camry.webp",
    imagePosition: "center",
  },
];

export const navItems = [
  {
    label: "Home",
    href: "/#home",
  },
  {
    label: "Services",
    href: "/#transportation",
  },
  {
    label: "Ziyarat",
    href: "/ziyarat",
  },
  {
    label: "Our Fleet",
    href: "/#fleet",
  },
  {
    label: "About Us",
    href: "/about",
  },
  {
    label: "Contact",
    href: "/#contact",
  },
];
