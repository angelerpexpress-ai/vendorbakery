export interface Product {
  id: string;
  name: string;
  category: string;
  image: string;
  features: string[];
  specifications: Record<string, string>;
  description: string;
}

export const products: Product[] = [
  {
    id: 'oven-deck',
    name: 'Oven Deck',
    category: 'Oven',
    image: '/Ovendeck1.png',
    features: [
      'Glass Door With Handle',
      'Burner atas & bawah',
      'Body Full Stainless Steel',
      'Adjustable Temperature (30 - 300 Celcius)',
      'Thermostat & Timer',
      'Digital Temperatur Display',
      'Alarm Indicator',
      'Interior Light',
      'Termasuk loyang aluminium 40 x 60 cm'
    ],
    specifications: {
      'Dimensi (P x L x T)': '131 x 84 x 167,5 Cm',
      'Daya Listrik': '225 W',
      'Daya Gas': '6 x 2.2 KW',
      'Kapasitas Loyang (40 x 60)': '6 buah'
    },
    description: 'Oven deck berkualitas tinggi dengan kontrol suhu digital dan fitur lengkap untuk kebutuhan bakery profesional.'
  },
  {
    id: 'mixer-willman',
    name: 'Mixer Roti WILLMAN BH20',
    category: 'Mixer',
    image: '/mixer1.png',
    features: [
      'Power 1,1 Kw',
      'Bowl Volume 20 L',
      'Max Kneading Capacity 3 kg',
      'Mixing Speed 105/180/425 (r/min)',
      'Desain ergonomis',
      'Motor berkualitas tinggi'
    ],
    specifications: {
      'Brand': 'WILLMAN',
      'Type': 'BH20',
      'Power': '1,1 Kw',
      'Voltage': '220V 50 Hz',
      'Dimension': '56 x 46 x 87.5 cm',
      'Weight': '73 kg (Net Weight)',
      'Bowl Volume': '20 L',
      'Max. Kneading Capacity': '3 kg',
      'Mixing Speed': '105 / 180 / 425 (r/min)'
    },
    description: 'Mixer roti profesional dengan kapasitas besar dan kecepatan yang dapat disesuaikan untuk berbagai jenis adonan.'
  },
  {
    id: 'freezer',
    name: 'Freezer Chiller',
    category: 'Pendingin',
    image: '/freezer1.png',
    features: [
      'Static cooling',
      'Kontrol suhu digital',
      'Sistem defrost otomatis',
      'Pintu ganda dengan kunci',
      'Rak stainless steel'
    ],
    specifications: {
      'Dimensi': '55 x 557 x 143,4 cm',
      'Suhu': '-14 ~ -24°C',
      'Voltage': '220V / 1P',
      'Volume': '189 Liter',
      'Watt': '250 Watt',
      'Berat': '45 Kg',
      'Kapasitas pembekuan': '55 Kg/24 jam',
      'Asli': 'China',
      'Refrigerant': 'R600a'
    },
    description: 'Freezer chiller dengan kapasitas besar dan sistem pendinginan yang efisien untuk kebutuhan komersial.'
  },
  {
    id: 'proofer-getra',
    name: 'Mesin Listrik Pengembang Roti GETRA FJ-15C',
    category: 'Proofer',
    image: '/proofing1.png',
    features: [
      'Kabinet dari stainless steel anti karat',
      'Kelembaban tinggi 80–85%',
      'Pengatur suhu digital',
      'Nampan aluminium',
      'Rak bisa diatur',
      'Roda untuk mobilitas'
    ],
    specifications: {
      'Ukuran': 'P 51 × L 73 × Tinggi 189 cm',
      'Suhu (°C)': '36 ~ 38',
      'Tegangan': '220V / 1P / 50Hz',
      'Daya Watt (W)': '1200W + 400W',
      'Berat (Kg)': '52',
      'Nampan': '15 buah'
    },
    description: 'Mesin pengembang roti dengan kontrol suhu dan kelembaban yang presisi untuk hasil fermentasi yang optimal.'
  },
  {
    id: 'chiller-gea',
    name: 'Undercounter Chiller GEA UCC-180-3DX',
    category: 'Pendingin',
    image: '/undercounterc1.png',
    features: [
      'Desain undercounter',
      'Kontrol suhu digital',
      'Sistem pendinginan efisien',
      'Pintu kaca tempered',
      'Rak stainless steel'
    ],
    specifications: {
      'Dimensi': '180 x 70 x 85 Cm',
      'Volume': '400 Liter',
      'Power': '360 Watt 220V, 1 P, 50Hz',
      'Temperature': '-2 s/d 10 Celsius',
      'Berat': '116 Kg',
      'Refrigerant': 'R134a'
    },
    description: 'Chiller undercounter dengan kapasitas besar dan sistem pendinginan yang handal untuk kebutuhan komersial.'
  },
  {
    id: 'cooling-rack',
    name: 'Cooling Rack Stainless Steel',
    category: 'Peralatan Dapur',
    image: '/coolingrak1.png',
    features: [
      'Material Stainless Steel berkualitas',
      'Desain ergonomis',
      'Mudah dibersihkan',
      'Tahan karat',
      'Cocok untuk berbagai ukuran'
    ],
    specifications: {
      'Material': 'Stainless Steel',
      'Ukuran': 'Standard',
      'Kapasitas': 'Fleksibel'
    },
    description: 'Cooling rack stainless steel yang praktis dan tahan lama untuk kebutuhan bakery.'
  }
];

export const categories = [
  { id: 'all', name: 'Semua Produk' },
  { id: 'oven', name: 'Oven' },
  { id: 'mixer', name: 'Mixer' },
  { id: 'pendingin', name: 'Pendingin' },
  { id: 'peralatan-dapur', name: 'Peralatan Dapur' },
  { id: 'proofer', name: 'Proofer' }
];
