import type { FurnitureServiceItem } from '../types/domain';

export const INITIAL_FURNITURE_SERVICES: FurnitureServiceItem[] = [
  {
    id: 'srv-wardrobe',
    code: 'FUR-01',
    category: 'Installation',
    name: {
      en: 'Wardrobe Assembly',
      id: 'Pemasangan Lemari Pakaian',
    },
    shortDesc: {
      en: 'Sliding or hinged wardrobe assembly, leveling, and wall anchoring.',
      id: 'Perakitan lemari pintu geser atau engsel, penyetelan rata, dan penguncian dinding.',
    },
    details: {
      en: 'Complete flat-pack unboxing, frame squaring, rail and door alignment, handle mounting, and anti-tip anchor installation for 2-door to 4-door bedroom wardrobes.',
      id: 'Pembongkaran kemasan flat-pack, perakitan rangka siku, penyetelan rel dan pintu, pemasangan pegangan, serta jangkar anti-roboh untuk lemari 2 hingga 4 pintu.',
    },
    estimatedDuration: '2–3 hrs',
    crewSize: 2,
    baseRateLabel: 'IDR 280k–420k (mock)',
    toolsIncluded: {
      en: ['Cordless driver', 'Laser level', 'Wall anchor kit', 'Floor protector'],
      id: ['Bor baterai', 'Waterpass laser', 'Paket angkur dinding', 'Pelindung lantai'],
    },
    active: true,
  },
  {
    id: 'srv-kitchen',
    code: 'FUR-02',
    category: 'Installation',
    name: {
      en: 'Kitchen Set Installation',
      id: 'Pemasangan Kitchen Set',
    },
    shortDesc: {
      en: 'Upper wall cabinet mounting, base unit alignment, and countertop seating.',
      id: 'Pemasangan kabinet gantung, penyetelan kabinet bawah, dan penempatan top table.',
    },
    details: {
      en: 'Precision mounting for modular upper and base kitchen cabinets including stud/masonry bracket anchoring, soft-close hinge tuning, and joint sealing around prep zones.',
      id: 'Pemasangan presisi kabinet dapur modular atas dan bawah termasuk braket dinding, penyetelan engsel soft-close, dan perapihan sambungan.',
    },
    estimatedDuration: '4–6 hrs',
    crewSize: 2,
    baseRateLabel: 'IDR 650k–1.1M (mock)',
    toolsIncluded: {
      en: ['Rotary hammer drill', 'Cabinet clamps', 'Spirit level', 'Silicone gun'],
      id: ['Bor beton', 'Klem kabinet', 'Waterpass', 'Alat sealant'],
    },
    active: true,
  },
  {
    id: 'srv-desk',
    code: 'FUR-03',
    category: 'Installation',
    name: {
      en: 'Office Desk Assembly',
      id: 'Perakitan Meja Kerja',
    },
    shortDesc: {
      en: 'Sit-stand or L-shaped desk assembly with basic under-desk cable trays.',
      id: 'Perakitan meja kerja L atau sit-stand termasuk pemasangan tray kabel dasar.',
    },
    details: {
      en: 'Frame assembly, desktop fastening, drawer pedestal setup, leveling feet adjustment, and cable grommet/tray attachment for home offices or team workstations.',
      id: 'Perakitan rangka, pengencangan daun meja, penyetelan laci, pengaturan kaki meja, dan pemasangan jalur kabel untuk ruang kerja rumah atau kantor.',
    },
    estimatedDuration: '1–2 hrs',
    crewSize: 1,
    baseRateLabel: 'IDR 180k–290k (mock)',
    toolsIncluded: {
      en: ['Hex & torque driver set', 'Rubber mallet', 'Cable clip kit'],
      id: ['Set kunci L & obeng torsi', 'Palu karet', 'Klip kabel dasar'],
    },
    active: true,
  },
  {
    id: 'srv-hinge',
    code: 'FUR-04',
    category: 'Repair',
    name: {
      en: 'Cabinet Hinge & Slider Repair',
      id: 'Perbaikan Engsel & Rel Kabinet',
    },
    shortDesc: {
      en: 'Replace sagging concealed hinges, bent drawer runners, and loose catches.',
      id: 'Penggantian engsel tanam yang kendur, rel laci macet, dan pengait longgar.',
    },
    details: {
      en: 'Diagnostic check for misaligned cabinet doors or sticking drawers, screw-hole reinforcement with wood dowels when needed, and replacement of standard concealed hinges or telescopic slides.',
      id: 'Pemeriksaan pintu kabinet miring atau laci seret, penguatan lubang sekrup dengan pasak kayu bila diperlukan, serta penggantian engsel tanam dan rel teleskopik.',
    },
    estimatedDuration: '1–1.5 hrs',
    crewSize: 1,
    baseRateLabel: 'IDR 140k–240k (mock)',
    toolsIncluded: {
      en: ['Replacement hinge kit (mock)', 'Wood dowel filler', 'Screwdriver set'],
      id: ['Paket engsel pengganti (simulasi)', 'Pasak kayu', 'Set obeng presisi'],
    },
    active: true,
  },
  {
    id: 'srv-sofa',
    code: 'FUR-05',
    category: 'Repair',
    name: {
      en: 'Sofa Frame Repair',
      id: 'Perbaikan Rangka Sofa',
    },
    shortDesc: {
      en: 'Reinforce creaking joints, loose sofa legs, and sagging base webbing.',
      id: 'Penguatan sambungan berbunyi, kaki sofa goyang, dan anyaman dasar kendur.',
    },
    details: {
      en: 'Structural inspection beneath the dust cover, corner-block reinforcement, leg bracket re-threading, and re-tensioning of elastic webbing for 2-seater and 3-seater sofas.',
      id: 'Pemeriksaan struktur bawah penutup debu, penguatan balok sudut, pemasangan ulang braket kaki, serta pengencangan ulang karet webbing sofa 2 hingga 3 dudukan.',
    },
    estimatedDuration: '2–3 hrs',
    crewSize: 2,
    baseRateLabel: 'IDR 260k–450k (mock)',
    toolsIncluded: {
      en: ['Staple gun', 'Corner brackets', 'Wood glue & clamps'],
      id: ['Stapler tembak', 'Braket sudut', 'Lem kayu & klem'],
    },
    active: true,
  },
  {
    id: 'srv-dining',
    code: 'FUR-06',
    category: 'Maintenance',
    name: {
      en: 'Wood Dining Set Tightening & Care',
      id: 'Perawatan & Pengencangan Meja Makan Kayu',
    },
    shortDesc: {
      en: 'Re-torque chair and table bolts, add felt pads, and apply light surface wax.',
      id: 'Pengencangan baut meja dan kursi, pemasangan felt pad, dan pelapisan wax ringan.',
    },
    details: {
      en: 'Preventive upkeep for 4-seat to 8-seat solid wood or veneer dining sets: bolt tightening, wobble leveling, replacement of felt glides, and neutral wax buffing.',
      id: 'Perawatan berkala set meja makan 4 hingga 8 kursi: pengencangan baut, penyetelan goyang, penggantian bantalan felt, dan pemolesan wax netral.',
    },
    estimatedDuration: '1.5–2 hrs',
    crewSize: 1,
    baseRateLabel: 'IDR 190k–300k (mock)',
    toolsIncluded: {
      en: ['Torque wrench set', 'Felt glide pack', 'Neutral wood wax & cloths'],
      id: ['Kunci torsi', 'Paket felt pad', 'Wax kayu netral & kain lap'],
    },
    active: true,
  },
  {
    id: 'srv-bedroom-delivery',
    code: 'FUR-07',
    category: 'Delivery',
    name: {
      en: 'Flat-Pack Bedroom Set Delivery',
      id: 'Pengiriman Set Kamar Flat-Pack',
    },
    shortDesc: {
      en: 'Protected drop-off for boxed bed frame, nightstands, and dresser units.',
      id: 'Pengiriman terlindungi untuk dus rangka tempat tidur, nakas, dan laci rias.',
    },
    details: {
      en: 'Scheduled room-of-choice placement for flat-pack bedroom cartons with corner-guard handling, box count verification, and packaging readiness for subsequent assembly.',
      id: 'Penempatan dus set kamar flat-pack sesuai ruangan tujuan, perlindungan sudut dus, verifikasi jumlah koli, dan persiapan kemasan sebelum perakitan.',
    },
    estimatedDuration: '1–2 hrs',
    crewSize: 2,
    baseRateLabel: 'IDR 220k–360k (mock)',
    toolsIncluded: {
      en: ['Moving blankets', 'Flatbed dolly', 'Straps & box checklist'],
      id: ['Selimut pelindung', 'Troli datar', 'Tali pengikat & daftar cek dus'],
    },
    active: true,
  },
];
