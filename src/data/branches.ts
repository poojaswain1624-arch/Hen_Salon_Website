export interface Branch {
  id: string;
  name: string;
  shortName: string;
  address: string;
  locality: string;
  city: string;
  postalCode: string;
  hours: string;
  phone: string;
  image: string;
  imageAlt: string;
  mapQueryUrl: string;
  mapEmbedUrl: string;
}

export const branches: Branch[] = [
  {
    id: "kalyan-nagar",
    name: "HEN Salon — Kalyan Nagar",
    shortName: "Kalyan Nagar (HRBR Layout)",
    address: "HRBR Layout 1st Block, Kalyan Nagar, Bengaluru 560043",
    locality: "HRBR Layout 1st Block, Kalyan Nagar",
    city: "Bengaluru",
    postalCode: "560043",
    hours: "Monday to Sunday, 10 am to 8 pm",
    phone: "9620471719",
    image: "/images/studio.jpg",
    imageAlt: "HEN Salon studio mirrors and styling stations in Kalyan Nagar, Bangalore",
    mapQueryUrl:
      "https://maps.google.com/?q=HRBR+Layout+1st+Block,+Kalyan+Nagar,+Bengaluru+560043",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=HRBR%20Layout%201st%20Block%2C%20Kalyan%20Nagar%2C%20Bengaluru%20560043&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
  {
    id: "banashankari",
    name: "HEN Salon — Banashankari 6th Stage",
    shortName: "Banashankari 6th Stage (Gubbalala)",
    address: "80ft Road, Gubbalala, Banashankari 6th Stage, Bangalore 560061",
    locality: "80ft Road, Gubbalala, Banashankari 6th Stage",
    city: "Bangalore",
    postalCode: "560061",
    hours: "Monday to Sunday, 10 am to 8 pm",
    phone: "9620471719",
    image: "/images/hen-studio/hair-1.webp",
    imageAlt: "HEN Salon sunlit styling studio in Banashankari 6th Stage, Bangalore",
    mapQueryUrl:
      "https://maps.google.com/?q=80ft+Road,+Gubbalala,+Banashankari+6th+Stage,+Bangalore+560061",
    mapEmbedUrl:
      "https://maps.google.com/maps?q=80ft%20Road%2C%20Gubbalala%2C%20Banashankari%206th%20Stage%2C%20Bangalore%20560061&t=&z=15&ie=UTF8&iwloc=&output=embed",
  },
];
