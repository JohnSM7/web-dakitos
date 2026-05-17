export type Location = {
  id: string;
  name: string;
  city: string;
  region: string;
  flagship?: boolean;
  address: {
    street: string;
    postalCode: string;
    city: string;
    country: string;
    full: string;
    coordinates: { lat: number; lng: number };
  };
  phone: string;
  phoneFormatted: string;
  hours: string;
  mapsUrl: string;
  embedUrl: string;
  orderUrl?: string;
  features: string[];
  accent: string;
};

const buildEmbed = (q: string) =>
  `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`;

export const locations: Location[] = [
  {
    id: 'lucero',
    name: 'Dakitos Lucero',
    city: 'Madrid',
    region: 'Latina · Madrid',
    flagship: true,
    address: {
      street: 'Calle de las Higueras, 59',
      postalCode: '28047',
      city: 'Madrid',
      country: 'España',
      full: 'Calle de las Higueras 59, 28047 Madrid',
      coordinates: { lat: 40.3955, lng: -3.7497 },
    },
    phone: '+34 672 20 11 33',
    phoneFormatted: '672 20 11 33',
    hours: 'Lun-Dom 10:00 – 23:00 (Mar cerrado)',
    mapsUrl: 'https://maps.google.com/?q=Calle+de+las+Higueras+59+Madrid',
    embedUrl: buildEmbed('Dakitos, Calle de las Higueras 59, 28047 Madrid'),
    orderUrl: 'https://www.ubereats.com/es/store/dakitos/3l8KJUE5RXiD5LyB95ZykA',
    features: ['Local insignia', 'Terraza', 'Reservas', 'A domicilio'],
    accent: 'from-dakitos-400 to-dakitos-600',
  },
  {
    id: 'carabanchel',
    name: 'Dakitos Carabanchel',
    city: 'Madrid',
    region: 'Carabanchel · Madrid',
    address: {
      street: 'Plaza Parroquia, 19',
      postalCode: '28025',
      city: 'Madrid',
      country: 'España',
      full: 'Plaza Parroquia 19, 28025 Madrid',
      coordinates: { lat: 40.3850, lng: -3.7339 },
    },
    phone: '+34 664 59 16 63',
    phoneFormatted: '664 59 16 63',
    hours: 'Lun-Dom 10:00 – 23:00',
    mapsUrl: 'https://maps.google.com/?q=Plaza+Parroquia+19+Madrid',
    embedUrl: buildEmbed('Dakitos Carabanchel, Plaza Parroquia 19, 28025 Madrid'),
    orderUrl: 'https://www.ubereats.com/es/store/dakitos-carabanchel/DOyy3DqCVIGm-tpLj2wyZA',
    features: ['Para llevar', 'A domicilio', 'Glovo & Uber Eats'],
    accent: 'from-venezuela-red to-dakitos-500',
  },
  {
    id: 'petrer',
    name: 'Dakitos Alicante',
    city: 'Petrer',
    region: 'Petrer · Alicante',
    address: {
      street: 'Calle de la Mancha, 54',
      postalCode: '03610',
      city: 'Petrer',
      country: 'España',
      full: 'Calle de la Mancha 54, 03610 Petrer, Alicante',
      coordinates: { lat: 38.4837, lng: -0.7711 },
    },
    phone: '+34 672 20 11 33',
    phoneFormatted: '672 20 11 33',
    hours: 'Lun-Dom 12:00 – 23:00',
    mapsUrl: 'https://maps.google.com/?q=Calle+de+la+Mancha+54+Petrer+Alicante',
    embedUrl: buildEmbed('Dakitos Alicante, Calle de la Mancha 54, 03610 Petrer'),
    orderUrl: 'https://www.ubereats.com/es-en/store/dakitos-alicante-calle-de-la-mancha-54/95SyJdNySMaTXBNRDial-A',
    features: ['Costa Blanca', 'Para llevar', 'A domicilio'],
    accent: 'from-emerald-500 to-dakitos-500',
  },
];
