const brands = [
  { id: 'aprilia', name: 'Aprilia', logo: 'fotos/simbolos/aprilia.webp' },
  { id: 'bmw', name: 'BMW', logo: 'fotos/simbolos/bmw.webp' },
  { id: 'ducati', name: 'Ducati', logo: 'fotos/simbolos/ducati.webp' },
  { id: 'honda', name: 'Honda', logo: 'fotos/simbolos/honda.webp' },
  { id: 'kawasaki', name: 'Kawasaki', logo: 'fotos/simbolos/kawasaki.webp' },
  { id: 'ktm', name: 'KTM', logo: 'fotos/simbolos/ktm.webp' },
  { id: 'suzuki', name: 'Suzuki', logo: 'fotos/simbolos/suzuki.webp' },
  { id: 'yamaha', name: 'Yamaha', logo: 'fotos/simbolos/yamaha.webp' }
];

const BASE_CLASSICAS = 'fotos/clássicas';
const BASE_DESPORTIVAS = 'fotos/desportivas';
const BASE_ENDURO = 'fotos/Enduro';
const BASE_ESTRADA = 'fotos/estrada';
const BASE_SCOOTER = 'fotos/scooter';
const BASE_TRAIL = 'fotos/trail';

const bikes = [
  // CLÁSSICAS — APRILIA
  {
    id: 'aprilia-classica-1',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'Red Rose',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '124 cc',
    power: '15 cv',
    torque: '12 Nm',
    weight: '128 kg',
    seat: '760 mm',
    consumption: '3,8 L/100km',
    image: `${BASE_CLASSICAS}/aprilia/mota1.jfif`,
    summary: 'Modelo clássico Aprilia Red Rose com postura custom/cruiser.'
  },
  {
    id: 'aprilia-classica-2',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'Scarabeo Cross 50',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '49 cc (2T)',
    power: '4 cv',
    torque: '4 Nm',
    weight: '84 kg',
    seat: '820 mm',
    consumption: '3,1 L/100km',
    image: `${BASE_CLASSICAS}/aprilia/mota2.jfif`,
    summary: 'Clássica Aprilia Scarabeo Cross de inspiração todo-o-terreno.'
  },
  {
    id: 'aprilia-classica-3',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'A33 (Scarabeo 50)',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '49 cc (2T)',
    power: '4 cv',
    torque: '4 Nm',
    weight: '86 kg',
    seat: '825 mm',
    consumption: '3,2 L/100km',
    image: `${BASE_CLASSICAS}/aprilia/mota3.jfif`,
    summary: 'Clássica Aprilia A33 de regularidade e terra.'
  },

  // DESPORTIVAS — APRILIA
  {
    id: 'aprilia-desportiva-1',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'RSV4',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '1099 cc',
    power: '217 cv',
    torque: '125 Nm',
    weight: '202 kg',
    seat: '845 mm',
    consumption: '6,9 L/100km',
    image: `${BASE_DESPORTIVAS}/aprilia/mota1.jfif`,
    summary: 'Superdesportiva Aprilia RSV4 com motor V4 de elevada performance.'
  },
  {
    id: 'aprilia-desportiva-2',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'RS 457',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '457 cc',
    power: '47,6 cv',
    torque: '43,5 Nm',
    weight: '175 kg',
    seat: '800 mm',
    consumption: '4,1 L/100km',
    image: `${BASE_DESPORTIVAS}/aprilia/mota2.jfif`,
    summary: 'Desportiva Aprilia RS 457 com motor bicilíndrico paralelo e quadro em alumínio.'
  },
  {
    id: 'aprilia-desportiva-3',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'RS 457',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '457 cc',
    power: '47,6 cv',
    torque: '43,5 Nm',
    weight: '175 kg',
    seat: '800 mm',
    consumption: '4,1 L/100km',
    image: `${BASE_DESPORTIVAS}/aprilia/mota3.jfif`,
    summary: 'Aprilia RS 457 de linha desportiva ágil e leve.'
  },
  {
    id: 'aprilia-desportiva-4',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'RS 457',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '457 cc',
    power: '47,6 cv',
    torque: '43,5 Nm',
    weight: '175 kg',
    seat: '800 mm',
    consumption: '4,1 L/100km',
    image: `${BASE_DESPORTIVAS}/aprilia/mota4.jfif`,
    summary: 'Aprilia RS 457 com perfil aerodinâmico inspirado na família RS.'
  },
  {
    id: 'aprilia-desportiva-5',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'RSV4 1100',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '1099 cc',
    power: '217 cv',
    torque: '125 Nm',
    weight: '202 kg',
    seat: '845 mm',
    consumption: '6,9 L/100km',
    image: `${BASE_DESPORTIVAS}/aprilia/mota5.jfif`,
    summary: 'Aprilia RSV4 1100 com motor V4 e pacote eletrónico APRC.'
  },
  {
    id: 'aprilia-desportiva-6',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'RSV4',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '1099 cc',
    power: '217 cv',
    torque: '125 Nm',
    weight: '202 kg',
    seat: '845 mm',
    consumption: '6,9 L/100km',
    image: `${BASE_DESPORTIVAS}/aprilia/mota6.jfif`,
    summary: 'Superdesportiva Aprilia RSV4 com carenagem aerodinâmica e asas integradas.'
  },

  // SCOOTER — APRILIA
  {
    id: 'aprilia-scooter-1',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'SR GT 125',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '125 cc',
    power: '15 cv',
    torque: '12 Nm',
    weight: '148 kg',
    seat: '799 mm',
    consumption: '2,5 L/100km',
    image: `${BASE_SCOOTER}/aprilia/mota1.avif`,
    summary: 'Scooter urbana crossover Aprilia SR GT 125 com postura de condução elevada.'
  },
  {
    id: 'aprilia-scooter-2',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'SR GT 125',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '125 cc',
    power: '15 cv',
    torque: '12 Nm',
    weight: '148 kg',
    seat: '799 mm',
    consumption: '2,5 L/100km',
    image: `${BASE_SCOOTER}/aprilia/mota2.avif`,
    summary: 'Aprilia SR GT 125 concebida para cidade e pequenos percursos fora do asfalto.'
  },
  {
    id: 'aprilia-scooter-3',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'SR 125',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '125 cc',
    power: '9,5 cv',
    torque: '9,6 Nm',
    weight: '122 kg',
    seat: '775 mm',
    consumption: '2,3 L/100km',
    image: `${BASE_SCOOTER}/aprilia/mota3.avif`,
    summary: 'Scooter ágil Aprilia SR 125 de vocação urbana e desportiva.'
  },

  // TRAIL — APRILIA
  {
    id: 'aprilia-trail-1',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'Tuareg 660',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '659 cc',
    power: '80 cv',
    torque: '70 Nm',
    weight: '204 kg',
    seat: '860 mm',
    consumption: '4,0 L/100km',
    image: `${BASE_TRAIL}/aprilia/moto1.avif`,
    summary: 'Trail média Aprilia Tuareg 660 com motor bicilíndrico paralelo e suspensões de longo curso.'
  },
  {
    id: 'aprilia-trail-2',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'Tuareg 660',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '659 cc',
    power: '80 cv',
    torque: '70 Nm',
    weight: '204 kg',
    seat: '860 mm',
    consumption: '4,0 L/100km',
    image: `${BASE_TRAIL}/aprilia/moto2.avif`,
    summary: 'Aprilia Tuareg 660 preparada para viagens de aventura e fora de estrada.'
  },
  {
    id: 'aprilia-trail-3',
    brandId: 'aprilia',
    brand: 'Aprilia',
    name: 'SX 125',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '124,2 cc',
    power: '15 cv',
    torque: '11,2 Nm',
    weight: '136 kg',
    seat: '880 mm',
    consumption: '2,6 L/100km',
    image: `${BASE_TRAIL}/aprilia/moto3.avif`,
    summary: 'Aprilia SX 125 de 125 cc leve e ágil para utilização mista em estrada e cidade.'
  },

  // CLÁSSICAS — BMW
  {
    id: 'bmw-classica-1',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'R 80 GS Basic',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '798 cc',
    power: '50 cv',
    torque: '57 Nm',
    weight: '209 kg',
    seat: '865 mm',
    consumption: '5,2 L/100km',
    image: `${BASE_CLASSICAS}/bmw/mota1.jpg`,
    summary: 'Clássica BMW R 80 GS Basic com motor boxer de dois cilindros.'
  },
  {
    id: 'bmw-classica-2',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'R 80 GS Kalahari',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '798 cc',
    power: '50 cv',
    torque: '57 Nm',
    weight: '210 kg',
    seat: '865 mm',
    consumption: '5,3 L/100km',
    image: `${BASE_CLASSICAS}/bmw/mota2.jpg`,
    summary: 'Edição clássica BMW R 80 GS Kalahari com bloco boxer.'
  },
  {
    id: 'bmw-classica-3',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'R 80 GS Kalahari',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '798 cc',
    power: '50 cv',
    torque: '57 Nm',
    weight: '210 kg',
    seat: '865 mm',
    consumption: '5,3 L/100km',
    image: `${BASE_CLASSICAS}/bmw/mota3.jpg`,
    summary: 'Clássica BMW R 80 GS Kalahari de espírito trail/aventura.'
  },

  // DESPORTIVAS — BMW
  {
    id: 'bmw-desportiva-1',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'S 1000 RR',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '999 cc',
    power: '210 cv',
    torque: '113 Nm',
    weight: '197 kg',
    seat: '832 mm',
    consumption: '6,4 L/100km',
    image: `${BASE_DESPORTIVAS}/bmw/mmota2.jfif`,
    summary: 'Superdesportiva BMW S 1000 RR com tecnologia ShiftCam e aerodinâmica otimizada.'
  },
  {
    id: 'bmw-desportiva-2',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'M 1000 RR',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '999 cc',
    power: '212 cv',
    torque: '113 Nm',
    weight: '192 kg',
    seat: '832 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_DESPORTIVAS}/bmw/mota1.jfif`,
    summary: 'Versão de homologação de pista BMW M 1000 RR com componentes em carbono.'
  },
  {
    id: 'bmw-desportiva-3',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'M 1000 XR',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '999 cc',
    power: '201 cv',
    torque: '113 Nm',
    weight: '223 kg',
    seat: '850 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_DESPORTIVAS}/bmw/mota3.jfif`,
    summary: 'Crossover desportiva BMW M 1000 XR de longa distância e elevada potência.'
  },
  {
    id: 'bmw-desportiva-4',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'S 1000 XR',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '999 cc',
    power: '170 cv',
    torque: '114 Nm',
    weight: '227 kg',
    seat: '850 mm',
    consumption: '6,2 L/100km',
    image: `${BASE_DESPORTIVAS}/bmw/mota4.jfif`,
    summary: 'Desportiva de aventura BMW S 1000 XR com motor de quatro cilindros em linha.'
  },
  {
    id: 'bmw-desportiva-5',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'R 1250 RS',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '1254 cc',
    power: '136 cv',
    torque: '143 Nm',
    weight: '243 kg',
    seat: '820 mm',
    consumption: '4,8 L/100km',
    image: `${BASE_DESPORTIVAS}/bmw/mota5.jfif`,
    summary: 'Sport-tourer BMW R 1250 RS com motor boxer ShiftCam.'
  },
  {
    id: 'bmw-desportiva-6',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'F 900 XR',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '895 cc',
    power: '105 cv',
    torque: '92 Nm',
    weight: '219 kg',
    seat: '825 mm',
    consumption: '4,2 L/100km',
    image: `${BASE_DESPORTIVAS}/bmw/mota6.jfif`,
    summary: 'Desportiva polivalente BMW F 900 XR com motor bicilíndrico paralelo.'
  },

  // ESTRADA — BMW
  {
    id: 'bmw-estrada-1',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'R 1250 R',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '1254 cc',
    power: '136 cv',
    torque: '143 Nm',
    weight: '239 kg',
    seat: '820 mm',
    consumption: '4,8 L/100km',
    image: `${BASE_ESTRADA}/bmw/mota1.jfif`,
    summary: 'Roadster BMW R 1250 R com motor boxer de binário elevado.'
  },
  {
    id: 'bmw-estrada-2',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'R 1250 RT',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '1254 cc',
    power: '136 cv',
    torque: '143 Nm',
    weight: '279 kg',
    seat: '805 mm',
    consumption: '4,8 L/100km',
    image: `${BASE_ESTRADA}/bmw/mota2.jfif`,
    summary: 'Turística de referência BMW R 1250 RT preparada para grandes viagens.'
  },
  {
    id: 'bmw-estrada-3',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'F 800 GT',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '798 cc',
    power: '90 cv',
    torque: '86 Nm',
    weight: '214 kg',
    seat: '800 mm',
    consumption: '4,3 L/100km',
    image: `${BASE_ESTRADA}/bmw/mota3.jfif`,
    summary: 'Sport-tourer média BMW F 800 GT com transmissão por correia dentada.'
  },
  {
    id: 'bmw-estrada-4',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'F 900 R',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '895 cc',
    power: '105 cv',
    torque: '92 Nm',
    weight: '211 kg',
    seat: '815 mm',
    consumption: '4,2 L/100km',
    image: `${BASE_ESTRADA}/bmw/mota4.jfif`,
    summary: 'Dynamic roadster BMW F 900 R ágil para estrada e curvas.'
  },

  // SCOOTER — BMW
  {
    id: 'bmw-scooter-1',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'C 650 GT',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '647 cc',
    power: '60 cv',
    torque: '63 Nm',
    weight: '261 kg',
    seat: '805 mm',
    consumption: '4,6 L/100km',
    image: `${BASE_SCOOTER}/bmw/mota1.jfif`,
    summary: 'Maxi-scooter BMW C 650 GT focada no conforto em cidade e estrada.'
  },
  {
    id: 'bmw-scooter-2',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'C 400 X',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '350 cc',
    power: '34 cv',
    torque: '35 Nm',
    weight: '206 kg',
    seat: '775 mm',
    consumption: '3,5 L/100km',
    image: `${BASE_SCOOTER}/bmw/mota2.jfif`,
    summary: 'Scooter urbana de média cilindrada BMW C 400 X.'
  },
  {
    id: 'bmw-scooter-3',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'C 400 GT',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '350 cc',
    power: '34 cv',
    torque: '35 Nm',
    weight: '214 kg',
    seat: '775 mm',
    consumption: '3,5 L/100km',
    image: `${BASE_SCOOTER}/bmw/mota3.jfif`,
    summary: 'Scooter Gran Turismo BMW C 400 GT com proteção aerodinâmica reforçada.'
  },
  {
    id: 'bmw-scooter-4',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'C 650 Sport',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '647 cc',
    power: '60 cv',
    torque: '63 Nm',
    weight: '249 kg',
    seat: '800 mm',
    consumption: '4,6 L/100km',
    image: `${BASE_SCOOTER}/bmw/mota4.jfif`,
    summary: 'Maxi-scooter dinâmica BMW C 650 Sport.'
  },

  // TRAIL — BMW
  {
    id: 'bmw-trail-1',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'F 900 GS',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '895 cc',
    power: '105 cv',
    torque: '93 Nm',
    weight: '219 kg',
    seat: '870 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_TRAIL}/bmw/mota1.jfif`,
    summary: 'Trail enduro BMW F 900 GS mais leve e orientada para todo-o-terreno.'
  },
  {
    id: 'bmw-trail-2',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'F 800 GS',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '895 cc',
    power: '87 cv',
    torque: '91 Nm',
    weight: '227 kg',
    seat: '815 mm',
    consumption: '4,3 L/100km',
    image: `${BASE_TRAIL}/bmw/mota2.jfif`,
    summary: 'Trail versátil BMW F 800 GS acessível e equilibrada para viagem e dia a dia.'
  },
  {
    id: 'bmw-trail-3',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'R 1250 GS Adventure',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1254 cc',
    power: '136 cv',
    torque: '143 Nm',
    weight: '268 kg',
    seat: '890 mm',
    consumption: '4,8 L/100km',
    image: `${BASE_TRAIL}/bmw/mota3.jfif`,
    summary: 'Big trail BMW R 1250 GS Adventure com depósito de 30 litros para grandes expedições.'
  },
  {
    id: 'bmw-trail-4',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'R 1300 GS',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1300 cc',
    power: '145 cv',
    torque: '149 Nm',
    weight: '237 kg',
    seat: '850 mm',
    consumption: '4,8 L/100km',
    image: `${BASE_TRAIL}/bmw/mota4.jfif`,
    summary: 'Nova geração BMW R 1300 GS mais compacta e potente.'
  },
  {
    id: 'bmw-trail-5',
    brandId: 'bmw',
    brand: 'BMW',
    name: 'R 1300 GS Adventure',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1300 cc',
    power: '145 cv',
    torque: '149 Nm',
    weight: '269 kg',
    seat: '870 mm',
    consumption: '4,9 L/100km',
    image: `${BASE_TRAIL}/bmw/mota5.jfif`,
    summary: 'BMW R 1300 GS Adventure preparada para longas viagens em qualquer terreno.'
  },

  // CLÁSSICAS — DUCATI
  {
    id: 'ducati-classica-1',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Clássica Ducati #1',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '340 cc',
    power: '27 cv',
    torque: '26 Nm',
    weight: '158 kg',
    seat: '790 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_CLASSICAS}/ducati/mota1.jpeg`,
    summary: 'Modelo clássico Ducati do arquivo de imagens.'
  },
  {
    id: 'ducati-classica-2',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Mark III 350',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '340 cc',
    power: '27 cv',
    torque: '26 Nm',
    weight: '164 kg',
    seat: '795 mm',
    consumption: '4,7 L/100km',
    image: `${BASE_CLASSICAS}/ducati/mota2.jpg`,
    summary: 'Clássica Ducati Mark III 350 monocilíndrica.'
  },
  {
    id: 'ducati-classica-3',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Clássica Ducati #3',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '249 cc',
    power: '24 cv',
    torque: '21 Nm',
    weight: '148 kg',
    seat: '785 mm',
    consumption: '4,1 L/100km',
    image: `${BASE_CLASSICAS}/ducati/mota3.jpg`,
    summary: 'Modelo clássico Ducati do arquivo de imagens.'
  },

  // DESPORTIVAS — DUCATI
  {
    id: 'ducati-desportiva-1',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Diavel V4',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '1158 cc',
    power: '168 cv',
    torque: '126 Nm',
    weight: '236 kg',
    seat: '790 mm',
    consumption: '6,4 L/100km',
    image: `${BASE_DESPORTIVAS}/ducati/mota1.jfif`,
    summary: 'Ducati Diavel V4 com motor V4 Granturismo e presença musculada.'
  },
  {
    id: 'ducati-desportiva-2',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Monster',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '937 cc',
    power: '111 cv',
    torque: '93 Nm',
    weight: '188 kg',
    seat: '820 mm',
    consumption: '5,2 L/100km',
    image: `${BASE_DESPORTIVAS}/ducati/mota2.jfif`,
    summary: 'Naked desportiva Ducati Monster leve e ágil com motor Testastretta 11°.'
  },
  {
    id: 'ducati-desportiva-3',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Panigale V4',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '1103 cc',
    power: '216 cv',
    torque: '120,9 Nm',
    weight: '191 kg',
    seat: '850 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_DESPORTIVAS}/ducati/mota3.jfif`,
    summary: 'Superdesportiva Ducati Panigale V4 inspirada na experiência em MotoGP.'
  },
  {
    id: 'ducati-desportiva-4',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Streetfighter V4',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '1103 cc',
    power: '208 cv',
    torque: '123 Nm',
    weight: '199 kg',
    seat: '845 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_DESPORTIVAS}/ducati/mota4.jfif`,
    summary: 'Hypernaked Ducati Streetfighter V4 com asas aerodinâmicas e motor Desmosedici Stradale.'
  },

  // ESTRADA — DUCATI
  {
    id: 'ducati-estrada-1',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Multistrada V4',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '1158 cc',
    power: '170 cv',
    torque: '125 Nm',
    weight: '227 kg',
    seat: '840 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_ESTRADA}/ducati/mota1.jfif`,
    summary: 'Ducati Multistrada V4 versátil para viagens longas e condução em estrada.'
  },
  {
    id: 'ducati-estrada-2',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Multistrada V4 Pikes Peak',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '1158 cc',
    power: '170 cv',
    torque: '124 Nm',
    weight: '225 kg',
    seat: '850 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_ESTRADA}/ducati/mota2.jfif`,
    summary: 'Versão mais desportiva e dinâmica da Ducati Multistrada V4 para estrada e curvas.'
  },
  {
    id: 'ducati-estrada-3',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Multistrada 1260 S Grand Tour',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '1262 cc',
    power: '158 cv',
    torque: '129,5 Nm',
    weight: '238 kg',
    seat: '825 mm',
    consumption: '5,5 L/100km',
    image: `${BASE_ESTRADA}/ducati/mota3.jfif`,
    summary: 'Ducati Multistrada 1260 S Grand Tour concebida para longas distâncias com conforto.'
  },
  {
    id: 'ducati-estrada-4',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Multistrada V4 S',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '1158 cc',
    power: '170 cv',
    torque: '125 Nm',
    weight: '231 kg',
    seat: '840 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_ESTRADA}/ducati/mota4.jfif`,
    summary: 'Ducati Multistrada V4 S com suspensões eletrónicas e equipamento de viagem.'
  },

  // SCOOTER — DUCATI
  {
    id: 'ducati-scooter-1',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Italjet Dragster',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '125 cc',
    power: '14 cv',
    torque: '11 Nm',
    weight: '135 kg',
    seat: '790 mm',
    consumption: '2,6 L/100km',
    image: `${BASE_SCOOTER}/ducati/mota1.jfif`,
    summary: 'Scooter de quadro treliçado e visual desportivo na pasta Ducati do arquivo de imagens.'
  },
  {
    id: 'ducati-scooter-2',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Super Soco CUx Ducati',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: 'Elétrico (Eq. 50 cc)',
    power: '2,7 kW (3,7 cv)',
    torque: '115 Nm',
    weight: '70 kg',
    seat: '720 mm',
    consumption: 'Autonomia ~65 km',
    image: `${BASE_SCOOTER}/ducati/mota2.jfif`,
    summary: 'Scooter 100% elétrica urbana Super Soco CUx em edição especial oficial Ducati.'
  },
  {
    id: 'ducati-scooter-3',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Thrust Motor Huracan 300',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '300 cc',
    power: '23 cv',
    torque: '24 Nm',
    weight: '178 kg',
    seat: '795 mm',
    consumption: '3,3 L/100km',
    image: `${BASE_SCOOTER}/ducati/mota3.jfif`,
    summary: 'Scooter GT Thrust Motor Huracan 300 na pasta Ducati do arquivo de imagens.'
  },

  // TRAIL — DUCATI
  {
    id: 'ducati-trail-1',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Multistrada V4 Rally',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1158 cc',
    power: '170 cv',
    torque: '125 Nm',
    weight: '260 kg',
    seat: '870 mm',
    consumption: '6,8 L/100km',
    image: `${BASE_TRAIL}/ducati/mota1.jfif`,
    summary: 'Big trail Ducati Multistrada V4 Rally com depósito de 30 litros e aptidão fora de estrada.'
  },
  {
    id: 'ducati-trail-2',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'DesertX',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '937 cc',
    power: '110 cv',
    torque: '92 Nm',
    weight: '223 kg',
    seat: '875 mm',
    consumption: '5,6 L/100km',
    image: `${BASE_TRAIL}/ducati/mota2.jfif`,
    summary: 'Trail de aventura Ducati DesertX com roda dianteira de 21 polegadas.'
  },
  {
    id: 'ducati-trail-3',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Multistrada V4',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1158 cc',
    power: '170 cv',
    torque: '125 Nm',
    weight: '227 kg',
    seat: '840 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_TRAIL}/ducati/mota3.png`,
    summary: 'Ducati Multistrada V4 preparada para percursos mistos e longas viagens.'
  },
  {
    id: 'ducati-trail-4',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'DesertX Rally',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '937 cc',
    power: '110 cv',
    torque: '92 Nm',
    weight: '224 kg',
    seat: '890 mm',
    consumption: '5,7 L/100km',
    image: `${BASE_TRAIL}/ducati/mota4.webp`,
    summary: 'Versão de orientação mais off-road Ducati DesertX Rally.'
  },
  {
    id: 'ducati-trail-5',
    brandId: 'ducati',
    brand: 'Ducati',
    name: 'Multistrada V4 Pikes Peak',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1158 cc',
    power: '170 cv',
    torque: '124 Nm',
    weight: '225 kg',
    seat: '850 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_TRAIL}/ducati/mota5.png`,
    summary: 'Ducati Multistrada V4 Pikes Peak com acerto desportivo.'
  },

  // CLÁSSICAS — HONDA
  {
    id: 'honda-classica-1',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CB750 Four',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '736 cc',
    power: '67 cv',
    torque: '60 Nm',
    weight: '215 kg',
    seat: '790 mm',
    consumption: '5,2 L/100km',
    image: `${BASE_CLASSICAS}/honda/mota1.jpg`,
    summary: 'Clássica Honda de quatro cilindros em linha.'
  },
  {
    id: 'honda-classica-2',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CB500 Four',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '498 cc',
    power: '48 cv',
    torque: '39 Nm',
    weight: '192 kg',
    seat: '785 mm',
    consumption: '4,5 L/100km',
    image: `${BASE_CLASSICAS}/honda/mota2.jpg`,
    summary: 'Clássica Honda de média cilindrada.'
  },
  {
    id: 'honda-classica-3',
    brandId: 'honda',
    brand: 'Honda',
    name: 'XL500S',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '498 cc',
    power: '33 cv',
    torque: '39 Nm',
    weight: '148 kg',
    seat: '825 mm',
    consumption: '4,3 L/100km',
    image: `${BASE_CLASSICAS}/honda/mota3.jpg`,
    summary: 'Trail clássica Honda monocilíndrica.'
  },
  {
    id: 'honda-classica-4',
    brandId: 'honda',
    brand: 'Honda',
    name: 'RS250R Clássica',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '249 cc',
    power: '45 cv',
    torque: '29 Nm',
    weight: '112 kg',
    seat: '775 mm',
    consumption: '5,8 L/100km',
    image: `${BASE_CLASSICAS}/honda/mota4.jpg`,
    summary: 'Desportiva clássica Honda com carenagem de competição.'
  },
  {
    id: 'honda-classica-5',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CB900F Bol d’Or',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '901 cc',
    power: '95 cv',
    torque: '76 Nm',
    weight: '238 kg',
    seat: '790 mm',
    consumption: '5,8 L/100km',
    image: `${BASE_CLASSICAS}/honda/mota5.jpg`,
    summary: 'Clássica Honda de grande cilindrada e quatro cilindros.'
  },
  {
    id: 'honda-classica-6',
    brandId: 'honda',
    brand: 'Honda',
    name: 'VFR750R (RC30)',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '748 cc',
    power: '112 cv',
    torque: '70 Nm',
    weight: '185 kg',
    seat: '785 mm',
    consumption: '6,0 L/100km',
    image: `${BASE_CLASSICAS}/honda/mota6.jpg`,
    summary: 'Ícone clássico Honda com motor V4 e braço oscilante monobraço.'
  },
  {
    id: 'honda-classica-7',
    brandId: 'honda',
    brand: 'Honda',
    name: 'VF1000R',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '998 cc',
    power: '116 cv',
    torque: '88 Nm',
    weight: '238 kg',
    seat: '790 mm',
    consumption: '6,3 L/100km',
    image: `${BASE_CLASSICAS}/honda/mota7.jpg`,
    summary: 'Desportiva clássica Honda com bloco V4.'
  },
  {
    id: 'honda-classica-8',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CBX1000',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '1047 cc',
    power: '105 cv',
    torque: '85 Nm',
    weight: '258 kg',
    seat: '795 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_CLASSICAS}/honda/mota8.jpg`,
    summary: 'Clássica Honda de seis cilindros em linha.'
  },
  {
    id: 'honda-classica-9',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CBX550F',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '572 cc',
    power: '60 cv',
    torque: '48 Nm',
    weight: '198 kg',
    seat: '785 mm',
    consumption: '5,0 L/100km',
    image: `${BASE_CLASSICAS}/honda/mota9.jpg`,
    summary: 'Clássica Honda de quatro cilindros com travagem dianteira em disco duplo.'
  },
  {
    id: 'honda-classica-10',
    brandId: 'honda',
    brand: 'Honda',
    name: 'Chopper Clássica Honda',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '736 cc',
    power: '65 cv',
    torque: '58 Nm',
    weight: '214 kg',
    seat: '760 mm',
    consumption: '5,3 L/100km',
    image: `${BASE_CLASSICAS}/honda/mota10.jpg`,
    summary: 'Clássica de perfil alongado baseada em mecânica Honda.'
  },
  {
    id: 'honda-classica-11',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CB550 Four',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '544 cc',
    power: '50 cv',
    torque: '41 Nm',
    weight: '193 kg',
    seat: '785 mm',
    consumption: '4,7 L/100km',
    image: `${BASE_CLASSICAS}/honda/mota11.jpg`,
    summary: 'Clássica Honda de quatro cilindros com escape 4-em-1.'
  },
  {
    id: 'honda-classica-12',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CB1100R',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '1062 cc',
    power: '115 cv',
    torque: '93 Nm',
    weight: '229 kg',
    seat: '795 mm',
    consumption: '6,2 L/100km',
    image: `${BASE_CLASSICAS}/honda/mota12.jpg`,
    summary: 'Clássica desportiva Honda de homologação.'
  },

  // DESPORTIVAS — HONDA
  {
    id: 'honda-desportiva-1',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CBR250RR',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '249,7 cc',
    power: '41 cv',
    torque: '25 Nm',
    weight: '168 kg',
    seat: '783 mm',
    consumption: '3,6 L/100km',
    image: `${BASE_DESPORTIVAS}/honda/mota1.jfif`,
    summary: 'Desportiva leve Honda CBR250RR com motor bicilíndrico de alta rotação.'
  },
  {
    id: 'honda-desportiva-2',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CBR1000RR-R Fireblade',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '1000 cc',
    power: '217 cv',
    torque: '113 Nm',
    weight: '201 kg',
    seat: '830 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_DESPORTIVAS}/honda/mota2.jfif`,
    summary: 'Superdesportiva Honda CBR1000RR-R Fireblade com asas aerodinâmicas.'
  },
  {
    id: 'honda-desportiva-3',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CBR500R',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '471 cc',
    power: '47,6 cv',
    torque: '43 Nm',
    weight: '192 kg',
    seat: '785 mm',
    consumption: '3,5 L/100km',
    image: `${BASE_DESPORTIVAS}/honda/mota3.jfif`,
    summary: 'Desportiva Honda CBR500R compatível com carta A2 e estética inspirada na Fireblade.'
  },
  {
    id: 'honda-desportiva-4',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CBR1000RR-R Fireblade SP',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '1000 cc',
    power: '217 cv',
    torque: '113 Nm',
    weight: '201 kg',
    seat: '830 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_DESPORTIVAS}/honda/mota4.jfif`,
    summary: 'Versão SP da Honda CBR1000RR-R Fireblade com suspensões Öhlins e travões Brembo.'
  },
  {
    id: 'honda-desportiva-5',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CBR1000RR-R Fireblade SP',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '1000 cc',
    power: '217 cv',
    torque: '113 Nm',
    weight: '201 kg',
    seat: '830 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_DESPORTIVAS}/honda/mota5.jfif`,
    summary: 'Superdesportiva Honda CBR1000RR-R Fireblade SP com motor de quatro cilindros em linha.'
  },

  // ESTRADA — HONDA
  {
    id: 'honda-estrada-1',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CB750 Hornet',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '755 cc',
    power: '92 cv',
    torque: '75 Nm',
    weight: '192 kg',
    seat: '795 mm',
    consumption: '4,3 L/100km',
    image: `${BASE_ESTRADA}/honda/mota1.png`,
    summary: 'Naked estradeira Honda CB750 Hornet leve e ágil com motor bicilíndrico paralelo.'
  },
  {
    id: 'honda-estrada-2',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CB750 Hornet',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '755 cc',
    power: '92 cv',
    torque: '75 Nm',
    weight: '192 kg',
    seat: '795 mm',
    consumption: '4,3 L/100km',
    image: `${BASE_ESTRADA}/honda/mota2.png`,
    summary: 'Honda CB750 Hornet com forquilha anodizada e postura desportiva para estrada.'
  },
  {
    id: 'honda-estrada-3',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CB1000 Hornet',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '1000 cc',
    power: '152 cv',
    torque: '104 Nm',
    weight: '211 kg',
    seat: '809 mm',
    consumption: '5,9 L/100km',
    image: `${BASE_ESTRADA}/honda/mota3.png`,
    summary: 'Streetfighter Honda CB1000 Hornet com motor de quatro cilindros em linha.'
  },
  {
    id: 'honda-estrada-4',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CB1000F',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '999 cc',
    power: '148 cv',
    torque: '103 Nm',
    weight: '214 kg',
    seat: '795 mm',
    consumption: '5,8 L/100km',
    image: `${BASE_ESTRADA}/honda/mota4.png`,
    summary: 'Roadster Honda CB1000F de inspiração clássica com motor de quatro cilindros.'
  },
  {
    id: 'honda-estrada-5',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CMX500 Rebel',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '471 cc',
    power: '46 cv',
    torque: '43 Nm',
    weight: '191 kg',
    seat: '690 mm',
    consumption: '3,7 L/100km',
    image: `${BASE_ESTRADA}/honda/mota5.png`,
    summary: 'Custom urbana Honda CMX500 Rebel de assento baixo e condução descontraída.'
  },
  {
    id: 'honda-estrada-6',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CL500',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '471 cc',
    power: '46,6 cv',
    torque: '43,4 Nm',
    weight: '192 kg',
    seat: '790 mm',
    consumption: '4,3 L/100km',
    image: `${BASE_ESTRADA}/honda/mota6.png`,
    summary: 'Scrambler Honda CL500 versátil para cidade, estrada e estradões ligeiros.'
  },
  {
    id: 'honda-estrada-7',
    brandId: 'honda',
    brand: 'Honda',
    name: 'GB350S',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '348 cc',
    power: '21 cv',
    torque: '29 Nm',
    weight: '178 kg',
    seat: '800 mm',
    consumption: '2,5 L/100km',
    image: `${BASE_ESTRADA}/honda/mota7.png`,
    summary: 'Roadster de estética clássica Honda GB350S com motor monocilíndrico.'
  },
  {
    id: 'honda-estrada-8',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CMX500 Rebel',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '471 cc',
    power: '46 cv',
    torque: '43 Nm',
    weight: '191 kg',
    seat: '690 mm',
    consumption: '3,7 L/100km',
    image: `${BASE_ESTRADA}/honda/mota8.png`,
    summary: 'Honda CMX500 Rebel em pintura vermelha com postura custom.'
  },

  // SCOOTER — HONDA
  {
    id: 'honda-scooter-1',
    brandId: 'honda',
    brand: 'Honda',
    name: 'Forza 750',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '745 cc',
    power: '58,6 cv',
    torque: '69 Nm',
    weight: '236 kg',
    seat: '790 mm',
    consumption: '3,6 L/100km',
    image: `${BASE_SCOOTER}/honda/mota1.png`,
    summary: 'Maxi-scooter premium Honda Forza 750 com caixa DCT e elevada capacidade turística.'
  },
  {
    id: 'honda-scooter-2',
    brandId: 'honda',
    brand: 'Honda',
    name: 'Forza 350',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '330 cc',
    power: '29,2 cv',
    torque: '31,5 Nm',
    weight: '185 kg',
    seat: '780 mm',
    consumption: '3,4 L/100km',
    image: `${BASE_SCOOTER}/honda/mota2.png`,
    summary: 'Scooter GT Honda Forza 350 equilibrada para deslocações diárias e via rápida.'
  },
  {
    id: 'honda-scooter-3',
    brandId: 'honda',
    brand: 'Honda',
    name: 'Forza 125',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '125 cc',
    power: '15 cv',
    torque: '12,2 Nm',
    weight: '164 kg',
    seat: '780 mm',
    consumption: '2,4 L/100km',
    image: `${BASE_SCOOTER}/honda/mota3.png`,
    summary: 'Scooter urbana e touring Honda Forza 125 de 125 cc.'
  },
  {
    id: 'honda-scooter-4',
    brandId: 'honda',
    brand: 'Honda',
    name: 'SH350i',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '330 cc',
    power: '29,2 cv',
    torque: '31,5 Nm',
    weight: '174 kg',
    seat: '805 mm',
    consumption: '3,3 L/100km',
    image: `${BASE_SCOOTER}/honda/mota4.png`,
    summary: 'Scooter de roda alta Honda SH350i com piso plano e top case.'
  },
  {
    id: 'honda-scooter-5',
    brandId: 'honda',
    brand: 'Honda',
    name: 'ADV350',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '330 cc',
    power: '29,2 cv',
    torque: '31,5 Nm',
    weight: '186 kg',
    seat: '795 mm',
    consumption: '3,4 L/100km',
    image: `${BASE_SCOOTER}/honda/mota5.png`,
    summary: 'Scooter de inspiração aventureira Honda ADV350 com suspensões de maior curso.'
  },
  {
    id: 'honda-scooter-6',
    brandId: 'honda',
    brand: 'Honda',
    name: 'PCX125',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '125 cc',
    power: '12,5 cv',
    torque: '11,8 Nm',
    weight: '132 kg',
    seat: '764 mm',
    consumption: '2,1 L/100km',
    image: `${BASE_SCOOTER}/honda/mota6.png`,
    summary: 'Scooter urbana compacta e económica Honda PCX125.'
  },
  {
    id: 'honda-scooter-7',
    brandId: 'honda',
    brand: 'Honda',
    name: 'EM1 e:',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: 'Elétrico (Eq. 50 cc)',
    power: '1,7 kW (2,3 cv)',
    torque: '90 Nm',
    weight: '95 kg',
    seat: '740 mm',
    consumption: 'Autonomia ~30–48 km',
    image: `${BASE_SCOOTER}/honda/mota7.png`,
    summary: 'Scooter 100% elétrica urbana Honda EM1 e: com bateria removível.'
  },
  {
    id: 'honda-scooter-8',
    brandId: 'honda',
    brand: 'Honda',
    name: 'Vision 110',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '109 cc',
    power: '8,7 cv',
    torque: '9 Nm',
    weight: '100 kg',
    seat: '785 mm',
    consumption: '1,9 L/100km',
    image: `${BASE_SCOOTER}/honda/mota8.png`,
    summary: 'Scooter leve e prática Honda Vision 110 para mobilidade urbana diária.'
  },

  // TRAIL — HONDA
  {
    id: 'honda-trail-1',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CRF1100L Africa Twin',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1084 cc',
    power: '102 cv',
    torque: '105 Nm',
    weight: '231 kg',
    seat: '850–870 mm',
    consumption: '4,9 L/100km',
    image: `${BASE_TRAIL}/honda/mota1.png`,
    summary: 'Trail de aventura Honda CRF1100L Africa Twin com roda dianteira de 21 polegadas.'
  },
  {
    id: 'honda-trail-2',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CRF1100L Africa Twin',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1084 cc',
    power: '102 cv',
    torque: '105 Nm',
    weight: '231 kg',
    seat: '850–870 mm',
    consumption: '4,9 L/100km',
    image: `${BASE_TRAIL}/honda/mota2.png`,
    summary: 'Honda CRF1100L Africa Twin em pintura preta preparada para estrada e terra.'
  },
  {
    id: 'honda-trail-3',
    brandId: 'honda',
    brand: 'Honda',
    name: 'CRF1100L Africa Twin Adventure Sports',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1084 cc',
    power: '102 cv',
    torque: '105 Nm',
    weight: '243 kg',
    seat: '835–855 mm',
    consumption: '4,9 L/100km',
    image: `${BASE_TRAIL}/honda/mota3.png`,
    summary: 'Versão Adventure Sports da Honda CRF1100L Africa Twin com maior autonomia de viagem.'
  },
  {
    id: 'honda-trail-4',
    brandId: 'honda',
    brand: 'Honda',
    name: 'NX500',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '471 cc',
    power: '47,6 cv',
    torque: '43 Nm',
    weight: '196 kg',
    seat: '830 mm',
    consumption: '3,6 L/100km',
    image: `${BASE_TRAIL}/honda/mota4.png`,
    summary: 'Trail média versátil Honda NX500 compatível com carta A2.'
  },
  {
    id: 'honda-trail-5',
    brandId: 'honda',
    brand: 'Honda',
    name: 'XL750 Transalp',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '755 cc',
    power: '92 cv',
    torque: '75 Nm',
    weight: '208 kg',
    seat: '850 mm',
    consumption: '4,3 L/100km',
    image: `${BASE_TRAIL}/honda/mota5.png`,
    summary: 'Trail média Honda XL750 Transalp com motor bicilíndrico paralelo de 755 cc.'
  },

  // CLÁSSICAS — KAWASAKI
  {
    id: 'kawasaki-gpz1100',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'GPz1100',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '1089 cc',
    power: '108 cv',
    torque: '93 Nm',
    weight: '245 kg',
    seat: '790 mm',
    consumption: '6,1 L/100km',
    image: `${BASE_CLASSICAS}/kawasaki/kawasaki_gpz1100.avif`,
    summary: 'Clássica desportiva Kawasaki da era anos 80.'
  },
  {
    id: 'kawasaki-h2',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'H2 750 Mach IV',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '748 cc (2T)',
    power: '74 cv',
    torque: '76 Nm',
    weight: '218 kg',
    seat: '800 mm',
    consumption: '6,8 L/100km',
    image: `${BASE_CLASSICAS}/kawasaki/kawasaki_h2.avif`,
    summary: 'Tricilíndrica clássica Kawasaki a dois tempos.'
  },
  {
    id: 'kawasaki-kz1000',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'KZ1000',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '1015 cc',
    power: '93 cv',
    torque: '85 Nm',
    weight: '242 kg',
    seat: '795 mm',
    consumption: '5,9 L/100km',
    image: `${BASE_CLASSICAS}/kawasaki/kawasaki_kz1000.avif`,
    summary: 'Clássica Kawasaki de quatro cilindros.'
  },
  {
    id: 'kawasaki-vulcan-2000',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Vulcan 2000',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '2053 cc',
    power: '103 cv',
    torque: '177 Nm',
    weight: '341 kg',
    seat: '690 mm',
    consumption: '6,4 L/100km',
    image: `${BASE_CLASSICAS}/kawasaki/kawasaki_vulcan_2000.avif`,
    summary: 'Modelo Vulcan da Kawasaki com motor V-twin de grande cilindrada.'
  },
  {
    id: 'kawasaki-z1',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Z1 900',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '903 cc',
    power: '82 cv',
    torque: '74 Nm',
    weight: '230 kg',
    seat: '790 mm',
    consumption: '5,7 L/100km',
    image: `${BASE_CLASSICAS}/kawasaki/kawasaki_z1.avif`,
    summary: 'Clássica Kawasaki Z1 de quatro cilindros.'
  },
  {
    id: 'kawasaki-zephyr-750',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Zephyr 750',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '738 cc',
    power: '76 cv',
    torque: '48 Nm',
    weight: '219 kg',
    seat: '785 mm',
    consumption: '5,3 L/100km',
    image: `${BASE_CLASSICAS}/kawasaki/kawasaki_zephyr_750_1.avif`,
    summary: 'Clássica Kawasaki Zephyr 750.'
  },
  {
    id: 'kawasaki-zrx1200r',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'ZRX1200R',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '1164 cc',
    power: '122 cv',
    torque: '112 Nm',
    weight: '226 kg',
    seat: '790 mm',
    consumption: '6,0 L/100km',
    image: `${BASE_CLASSICAS}/kawasaki/kawasaki_zrx1200r-1.avif`,
    summary: 'Clássica Kawasaki ZRX1200R.'
  },
  {
    id: 'kawasaki-zx-7rr',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'ZX-7RR',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '748 cc',
    power: '122 cv',
    torque: '77 Nm',
    weight: '201 kg',
    seat: '785 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_CLASSICAS}/kawasaki/kawasaki_zx-7rr.avif`,
    summary: 'Clássica desportiva Kawasaki ZX-7RR.'
  },
  {
    id: 'kawasaki-zx-11-ninja',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'ZX-11 Ninja',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '1052 cc',
    power: '147 cv',
    torque: '110 Nm',
    weight: '233 kg',
    seat: '780 mm',
    consumption: '6,4 L/100km',
    image: `${BASE_CLASSICAS}/kawasaki/kawasaki_zx-11_ninja.avif`,
    summary: 'Clássica Kawasaki ZX-11 Ninja.'
  },

  // DESPORTIVAS — KAWASAKI
  {
    id: 'kawasaki-desportiva-1',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Ninja 125 SE',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '125 cc',
    power: '15 cv',
    torque: '11,7 Nm',
    weight: '148 kg',
    seat: '785 mm',
    consumption: '2,6 L/100km',
    image: `${BASE_DESPORTIVAS}/kawasaki/mota1.png`,
    summary: 'Desportiva leve Kawasaki Ninja 125 SE com estética inspirada na família Ninja.'
  },
  {
    id: 'kawasaki-desportiva-2',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Ninja 500',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '451 cc',
    power: '45,4 cv',
    torque: '42,6 Nm',
    weight: '171 kg',
    seat: '785 mm',
    consumption: '3,8 L/100km',
    image: `${BASE_DESPORTIVAS}/kawasaki/mota2.png`,
    summary: 'Desportiva Kawasaki Ninja 500 com motor bicilíndrico paralelo de 451 cc e quadro em treliça.'
  },
  {
    id: 'kawasaki-desportiva-3',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Ninja 500 SE',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '451 cc',
    power: '45,4 cv',
    torque: '42,6 Nm',
    weight: '172 kg',
    seat: '785 mm',
    consumption: '3,8 L/100km',
    image: `${BASE_DESPORTIVAS}/kawasaki/mota3.png`,
    summary: 'Versão Special Edition da Kawasaki Ninja 500 com esquema cromático Lime Green.'
  },
  {
    id: 'kawasaki-desportiva-4',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Ninja 650',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '649 cc',
    power: '68 cv',
    torque: '64 Nm',
    weight: '193 kg',
    seat: '790 mm',
    consumption: '4,3 L/100km',
    image: `${BASE_DESPORTIVAS}/kawasaki/mota4.png`,
    summary: 'Desportiva versátil Kawasaki Ninja 650 com motor bicilíndrico paralelo de 649 cc.'
  },
  {
    id: 'kawasaki-desportiva-5',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Ninja ZX-4RR',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '399 cc',
    power: '77 cv',
    torque: '39 Nm',
    weight: '189 kg',
    seat: '800 mm',
    consumption: '4,6 L/100km',
    image: `${BASE_DESPORTIVAS}/kawasaki/mota5.png`,
    summary: 'Supersport compacta Kawasaki Ninja ZX-4RR com motor de quatro cilindros em linha de alta rotação.'
  },
  {
    id: 'kawasaki-desportiva-6',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Ninja ZX-10R',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '998 cc',
    power: '203 cv',
    torque: '114,9 Nm',
    weight: '207 kg',
    seat: '835 mm',
    consumption: '6,3 L/100km',
    image: `${BASE_DESPORTIVAS}/kawasaki/mota6.png`,
    summary: 'Superdesportiva Kawasaki Ninja ZX-10R desenvolvida com base na experiência em Superbike.'
  },
  {
    id: 'kawasaki-desportiva-7',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Ninja H2 SX SE',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '998 cc',
    power: '200 cv',
    torque: '137,3 Nm',
    weight: '267 kg',
    seat: '835 mm',
    consumption: '5,7 L/100km',
    image: `${BASE_DESPORTIVAS}/kawasaki/mota7.png`,
    summary: 'Sport-tourer sobrealimentada Kawasaki Ninja H2 SX SE com motor de quatro cilindros com compressor.'
  },
  {
    id: 'kawasaki-desportiva-8',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Ninja H2 SX SE',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '998 cc',
    power: '200 cv',
    torque: '137,3 Nm',
    weight: '267 kg',
    seat: '835 mm',
    consumption: '5,7 L/100km',
    image: `${BASE_DESPORTIVAS}/kawasaki/mota8.png`,
    summary: 'Kawasaki Ninja H2 SX SE de elevada capacidade turística e aceleração sobrealimentada.'
  },
  {
    id: 'kawasaki-desportiva-9',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Ninja 1100SX SE',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '1099 cc',
    power: '136 cv',
    torque: '113 Nm',
    weight: '234 kg',
    seat: '820 mm',
    consumption: '5,6 L/100km',
    image: `${BASE_DESPORTIVAS}/kawasaki/mota9.png`,
    summary: 'Sport-tourer Kawasaki Ninja 1100SX SE com motor de quatro cilindros em linha de 1099 cc.'
  },

  // ESTRADA — KAWASAKI
  {
    id: 'kawasaki-estrada-1',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Z500 SE',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '451 cc',
    power: '45,4 cv',
    torque: '42,6 Nm',
    weight: '168 kg',
    seat: '785 mm',
    consumption: '3,8 L/100km',
    image: `${BASE_ESTRADA}/kawasaki/mota1.png`,
    summary: 'Naked urbana e de estrada Kawasaki Z500 SE com estilo Sugomi.'
  },
  {
    id: 'kawasaki-estrada-2',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Z500',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '451 cc',
    power: '45,4 cv',
    torque: '42,6 Nm',
    weight: '167 kg',
    seat: '785 mm',
    consumption: '3,8 L/100km',
    image: `${BASE_ESTRADA}/kawasaki/mota2.png`,
    summary: 'Supernaked leve Kawasaki Z500 com motor bicilíndrico de 451 cc e quadro em treliça.'
  },
  {
    id: 'kawasaki-estrada-3',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Z650',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '649 cc',
    power: '68 cv',
    torque: '64 Nm',
    weight: '187 kg',
    seat: '790 mm',
    consumption: '4,3 L/100km',
    image: `${BASE_ESTRADA}/kawasaki/mota3.png`,
    summary: 'Naked de média cilindrada Kawasaki Z650 ágil para cidade e estrada.'
  },
  {
    id: 'kawasaki-estrada-4',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Z650',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '649 cc',
    power: '68 cv',
    torque: '64 Nm',
    weight: '187 kg',
    seat: '790 mm',
    consumption: '4,3 L/100km',
    image: `${BASE_ESTRADA}/kawasaki/mota4.png`,
    summary: 'Kawasaki Z650 com postura descontraída e motor bicilíndrico paralelo.'
  },
  {
    id: 'kawasaki-estrada-5',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Z900',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '948 cc',
    power: '125 cv',
    torque: '98,6 Nm',
    weight: '212 kg',
    seat: '795 mm',
    consumption: '5,7 L/100km',
    image: `${BASE_ESTRADA}/kawasaki/mota5.png`,
    summary: 'Supernaked Kawasaki Z900 com motor de quatro cilindros em linha de 948 cc.'
  },
  {
    id: 'kawasaki-estrada-6',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Z900',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '948 cc',
    power: '125 cv',
    torque: '98,6 Nm',
    weight: '212 kg',
    seat: '795 mm',
    consumption: '5,7 L/100km',
    image: `${BASE_ESTRADA}/kawasaki/mota6.png`,
    summary: 'Kawasaki Z900 de resposta enérgica e ciclística precisa em estrada.'
  },
  {
    id: 'kawasaki-estrada-7',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Z1100',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '1099 cc',
    power: '136 cv',
    torque: '113 Nm',
    weight: '221 kg',
    seat: '815 mm',
    consumption: '5,6 L/100km',
    image: `${BASE_ESTRADA}/kawasaki/mota7.png`,
    summary: 'Supernaked Kawasaki Z1100 com motor de quatro cilindros em linha e pacote eletrónico avançado.'
  },
  {
    id: 'kawasaki-estrada-8',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Z H2',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '998 cc',
    power: '200 cv',
    torque: '137 Nm',
    weight: '239 kg',
    seat: '830 mm',
    consumption: '6,4 L/100km',
    image: `${BASE_ESTRADA}/kawasaki/mota8.png`,
    summary: 'Hypernaked Kawasaki Z H2 com motor sobrealimentado e quadro em treliça.'
  },

  // SCOOTER — KAWASAKI
  {
    id: 'kawasaki-scooter-1',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'J300',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '299 cc',
    power: '27,6 cv',
    torque: '28,7 Nm',
    weight: '191 kg',
    seat: '775 mm',
    consumption: '3,5 L/100km',
    image: `${BASE_SCOOTER}/kawasaki/mota1.jfif`,
    summary: 'Scooter urbana e de estrada Kawasaki J300 equipada com top case.'
  },
  {
    id: 'kawasaki-scooter-2',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'J300',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '299 cc',
    power: '27,6 cv',
    torque: '28,7 Nm',
    weight: '191 kg',
    seat: '775 mm',
    consumption: '3,5 L/100km',
    image: `${BASE_SCOOTER}/kawasaki/mota2.jfif`,
    summary: 'Scooter Kawasaki J300 com design desportivo e posição de condução confortável.'
  },

  // TRAIL — KAWASAKI
  {
    id: 'kawasaki-trail-1',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Versys 650',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '649 cc',
    power: '67 cv',
    torque: '61 Nm',
    weight: '219 kg',
    seat: '845 mm',
    consumption: '4,5 L/100km',
    image: `${BASE_TRAIL}/kawasaki/mota1.png`,
    summary: 'Adventure tourer Kawasaki Versys 650 concebida para estrada e viagens versáteis.'
  },
  {
    id: 'kawasaki-trail-2',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Versys 1100',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1099 cc',
    power: '135 cv',
    torque: '112 Nm',
    weight: '255 kg',
    seat: '820 mm',
    consumption: '5,8 L/100km',
    image: `${BASE_TRAIL}/kawasaki/mota2.png`,
    summary: 'Tourer de aventura Kawasaki Versys 1100 com motor de quatro cilindros em linha.'
  },
  {
    id: 'kawasaki-trail-3',
    brandId: 'kawasaki',
    brand: 'Kawasaki',
    name: 'Versys 1100 S',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1099 cc',
    power: '135 cv',
    torque: '112 Nm',
    weight: '257 kg',
    seat: '820 mm',
    consumption: '5,8 L/100km',
    image: `${BASE_TRAIL}/kawasaki/mota3.png`,
    summary: 'Versão S da Kawasaki Versys 1100 orientada para conforto e viagens de longa distância.'
  },

  // CLÁSSICAS — KTM
  {
    id: 'ktm-classica-1',
    brandId: 'ktm',
    brand: 'KTM',
    name: '175 GS (1972)',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '175 cc (2T)',
    power: '23 cv',
    torque: '21 Nm',
    weight: '114 kg',
    seat: '870 mm',
    consumption: '4,5 L/100km',
    image: `${BASE_CLASSICAS}/ktm/mota1.jfif`,
    summary: 'Enduro clássica KTM 175 GS dos anos 70.'
  },
  {
    id: 'ktm-classica-2',
    brandId: 'ktm',
    brand: 'KTM',
    name: '400 EXC',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '398 cc',
    power: '42 cv',
    torque: '38 Nm',
    weight: '122 kg',
    seat: '910 mm',
    consumption: '4,8 L/100km',
    image: `${BASE_CLASSICAS}/ktm/mota2.jfif`,
    summary: 'Enduro KTM 400 EXC com motor monocilíndrico a 4 tempos.'
  },
  {
    id: 'ktm-classica-3',
    brandId: 'ktm',
    brand: 'KTM',
    name: 'GS 125',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '124 cc (2T)',
    power: '22 cv',
    torque: '18 Nm',
    weight: '110 kg',
    seat: '865 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_CLASSICAS}/ktm/mota3.jfif`,
    summary: 'Clássica KTM GS 125 de regularidade e todo-o-terreno.'
  },
  {
    id: 'ktm-classica-4',
    brandId: 'ktm',
    brand: 'KTM',
    name: 'T 125 Trial',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '124 cc (2T)',
    power: '18 cv',
    torque: '16 Nm',
    weight: '111 kg',
    seat: '820 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_CLASSICAS}/ktm/mota4.jfif`,
    summary: 'Clássica KTM T 125 dedicada ao trial dos anos 70.'
  },

  // DESPORTIVAS — KTM
  {
    id: 'ktm-desportiva-1',
    brandId: 'ktm',
    brand: 'KTM',
    name: 'RC 990 R',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '947 cc',
    power: '130 cv',
    torque: '103 Nm',
    weight: '195 kg',
    seat: '854 mm',
    consumption: '5,2 L/100km',
    image: `${BASE_DESPORTIVAS}/ktm/mota1.png`,
    summary: 'Desportiva KTM RC 990 R com motor bicilíndrico paralelo e estética inspirada na competição.'
  },
  {
    id: 'ktm-desportiva-2',
    brandId: 'ktm',
    brand: 'KTM',
    name: 'RC 8C',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '889 cc',
    power: '135 cv',
    torque: '98 Nm',
    weight: '142 kg',
    seat: '820 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_DESPORTIVAS}/ktm/mota2.png`,
    summary: 'Desportiva de circuito KTM RC 8C com quadro em aço Cro-Mo e suspensões WP.'
  },
  {
    id: 'ktm-desportiva-3',
    brandId: 'ktm',
    brand: 'KTM',
    name: 'RC 990 R',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '947 cc',
    power: '130 cv',
    torque: '103 Nm',
    weight: '195 kg',
    seat: '854 mm',
    consumption: '5,2 L/100km',
    image: `${BASE_DESPORTIVAS}/ktm/mota3.png`,
    summary: 'KTM RC 990 R em decoração branca e preta com carenagem aerodinâmica.'
  },
  {
    id: 'ktm-desportiva-4',
    brandId: 'ktm',
    brand: 'KTM',
    name: 'RC 390',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '373 cc',
    power: '44 cv',
    torque: '37 Nm',
    weight: '172 kg',
    seat: '824 mm',
    consumption: '3,4 L/100km',
    image: `${BASE_DESPORTIVAS}/ktm/mota4.png`,
    summary: 'Desportiva leve KTM RC 390 com quadro em treliça e vocação desportiva em estrada e pista.'
  },
  {
    id: 'ktm-desportiva-5',
    brandId: 'ktm',
    brand: 'KTM',
    name: 'RC 390',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '373 cc',
    power: '44 cv',
    torque: '37 Nm',
    weight: '172 kg',
    seat: '824 mm',
    consumption: '3,4 L/100km',
    image: `${BASE_DESPORTIVAS}/ktm/mota5.png`,
    summary: 'KTM RC 390 em esquema azul e laranja com posição de condução desportiva.'
  },
  {
    id: 'ktm-desportiva-6',
    brandId: 'ktm',
    brand: 'KTM',
    name: 'RC 390',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '373 cc',
    power: '44 cv',
    torque: '37 Nm',
    weight: '172 kg',
    seat: '824 mm',
    consumption: '3,4 L/100km',
    image: `${BASE_DESPORTIVAS}/ktm/mota6.png`,
    summary: 'KTM RC 390 ágil e leve com motor monocilíndrico a quatro tempos.'
  },

  // ESTRADA — KTM
  {
    id: 'ktm-estrada-1',
    brandId: 'ktm',
    brand: 'KTM',
    name: '1390 Super Duke R',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '1350 cc',
    power: '190 cv',
    torque: '145 Nm',
    weight: '200,5 kg',
    seat: '834 mm',
    consumption: '5,9 L/100km',
    image: `${BASE_ESTRADA}/ktm/mota1.png`,
    summary: 'Hypernaked KTM 1390 Super Duke R com motor V-twin de 1350 cc e suspensões WP APEX.'
  },
  {
    id: 'ktm-estrada-2',
    brandId: 'ktm',
    brand: 'KTM',
    name: '1390 Super Duke R',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '1350 cc',
    power: '190 cv',
    torque: '145 Nm',
    weight: '200,5 kg',
    seat: '834 mm',
    consumption: '5,9 L/100km',
    image: `${BASE_ESTRADA}/ktm/mota2.png`,
    summary: 'KTM 1390 Super Duke R em pintura escura com quadro em treliça laranja.'
  },
  {
    id: 'ktm-estrada-3',
    brandId: 'ktm',
    brand: 'KTM',
    name: '990 Duke',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '947 cc',
    power: '123 cv',
    torque: '103 Nm',
    weight: '190 kg',
    seat: '825 mm',
    consumption: '4,7 L/100km',
    image: `${BASE_ESTRADA}/ktm/mota3.png`,
    summary: 'Naked desportiva KTM 990 Duke com motor bicilíndrico paralelo e elevada agilidade.'
  },
  {
    id: 'ktm-estrada-4',
    brandId: 'ktm',
    brand: 'KTM',
    name: '990 Duke',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '947 cc',
    power: '123 cv',
    torque: '103 Nm',
    weight: '190 kg',
    seat: '825 mm',
    consumption: '4,7 L/100km',
    image: `${BASE_ESTRADA}/ktm/mota4.png`,
    summary: 'KTM 990 Duke em laranja com ciclística afiada para estrada.'
  },
  {
    id: 'ktm-estrada-5',
    brandId: 'ktm',
    brand: 'KTM',
    name: '790 Duke',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '799 cc',
    power: '95 cv',
    torque: '87 Nm',
    weight: '187 kg',
    seat: '825 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_ESTRADA}/ktm/mota5.png`,
    summary: 'Naked de média cilindrada KTM 790 Duke leve e fácil de colocar em curva.'
  },
  {
    id: 'ktm-estrada-6',
    brandId: 'ktm',
    brand: 'KTM',
    name: '390 Duke',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '399 cc',
    power: '45 cv',
    torque: '39 Nm',
    weight: '165 kg',
    seat: '820 mm',
    consumption: '3,4 L/100km',
    image: `${BASE_ESTRADA}/ktm/mota6.png`,
    summary: 'Naked urbana e de estrada KTM 390 Duke ágil e leve.'
  },
  {
    id: 'ktm-estrada-7',
    brandId: 'ktm',
    brand: 'KTM',
    name: '1390 Super Duke R EVO',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '1350 cc',
    power: '190 cv',
    torque: '145 Nm',
    weight: '201,5 kg',
    seat: '834 mm',
    consumption: '5,9 L/100km',
    image: `${BASE_ESTRADA}/ktm/mota7.png`,
    summary: 'Versão EVO da KTM 1390 Super Duke R com suspensões semi-ativas.'
  },

  // ENDURO — KTM
  {
    id: 'ktm-enduro-1',
    brandId: 'ktm',
    brand: 'KTM',
    name: '300 EXC',
    category: 'enduro',
    categoryLabel: 'Enduro',
    cc: '293 cc (2T)',
    power: '49 cv',
    torque: '45 Nm',
    weight: '104,6 kg',
    seat: '963 mm',
    consumption: '4,6 L/100km',
    image: `${BASE_ENDURO}/ktm/mota1.png`,
    summary: 'Enduro KTM 300 EXC a dois tempos concebida para trilhos técnicos e fora de estrada.'
  },
  {
    id: 'ktm-enduro-2',
    brandId: 'ktm',
    brand: 'KTM',
    name: '350 EXC-F',
    category: 'enduro',
    categoryLabel: 'Enduro',
    cc: '349,7 cc',
    power: '45 cv',
    torque: '39 Nm',
    weight: '107 kg',
    seat: '963 mm',
    consumption: '4,5 L/100km',
    image: `${BASE_ENDURO}/ktm/mota2.png`,
    summary: 'Enduro a quatro tempos KTM 350 EXC-F com suspensões WP e peso reduzido.'
  },
  {
    id: 'ktm-enduro-3',
    brandId: 'ktm',
    brand: 'KTM',
    name: '250 EXC',
    category: 'enduro',
    categoryLabel: 'Enduro',
    cc: '249 cc (2T)',
    power: '43 cv',
    torque: '38 Nm',
    weight: '103 kg',
    seat: '963 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_ENDURO}/ktm/mota3.png`,
    summary: 'Enduro KTM 250 EXC a dois tempos leve e ágil para percursos off-road.'
  },
  {
    id: 'ktm-enduro-4',
    brandId: 'ktm',
    brand: 'KTM',
    name: '450 EXC-F',
    category: 'enduro',
    categoryLabel: 'Enduro',
    cc: '510 cc',
    power: '56 cv',
    torque: '50 Nm',
    weight: '108 kg',
    seat: '963 mm',
    consumption: '4,8 L/100km',
    image: `${BASE_ENDURO}/ktm/mota4.png`,
    summary: 'Enduro KTM 450 EXC-F de elevada tração e binário para todo-o-terreno exigente.'
  },

  // TRAIL — KTM
  {
    id: 'ktm-trail-1',
    brandId: 'ktm',
    brand: 'KTM',
    name: '890 Adventure R',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '889 cc',
    power: '105 cv',
    torque: '100 Nm',
    weight: '216 kg',
    seat: '880 mm',
    consumption: '4,5 L/100km',
    image: `${BASE_TRAIL}/ktm/mota1.png`,
    summary: 'Trail de aventura KTM 890 Adventure R com suspensões WP XPLOR de longo curso.'
  },
  {
    id: 'ktm-trail-2',
    brandId: 'ktm',
    brand: 'KTM',
    name: '390 Adventure R',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '399 cc',
    power: '46 cv',
    torque: '39 Nm',
    weight: '177 kg',
    seat: '870 mm',
    consumption: '3,4 L/100km',
    image: `${BASE_TRAIL}/ktm/mota2.png`,
    summary: 'Trail leve KTM 390 Adventure R orientada para estradões e viagem mista.'
  },
  {
    id: 'ktm-trail-3',
    brandId: 'ktm',
    brand: 'KTM',
    name: '890 Adventure R Rally',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '889 cc',
    power: '105 cv',
    torque: '100 Nm',
    weight: '215 kg',
    seat: '910 mm',
    consumption: '4,6 L/100km',
    image: `${BASE_TRAIL}/ktm/mota3.png`,
    summary: 'Versão Rally da KTM 890 Adventure R focada na condução fora de estrada.'
  },
  {
    id: 'ktm-trail-4',
    brandId: 'ktm',
    brand: 'KTM',
    name: '790 Adventure',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '799 cc',
    power: '95 cv',
    torque: '88 Nm',
    weight: '208 kg',
    seat: '840 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_TRAIL}/ktm/mota4.png`,
    summary: 'Trail versátil KTM 790 Adventure para utilização em estrada e terra.'
  },
  {
    id: 'ktm-trail-5',
    brandId: 'ktm',
    brand: 'KTM',
    name: '1290 Super Adventure S',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1301 cc',
    power: '160 cv',
    torque: '140 Nm',
    weight: '245 kg',
    seat: '849–869 mm',
    consumption: '5,7 L/100km',
    image: `${BASE_TRAIL}/ktm/mota5.png`,
    summary: 'Big trail KTM 1290 Super Adventure S com motor V-twin de 1301 cc e suspensões WP SAT.'
  },
  {
    id: 'ktm-trail-6',
    brandId: 'ktm',
    brand: 'KTM',
    name: '1290 Super Adventure R',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1301 cc',
    power: '160 cv',
    torque: '140 Nm',
    weight: '246 kg',
    seat: '880 mm',
    consumption: '5,8 L/100km',
    image: `${BASE_TRAIL}/ktm/mota6.png`,
    summary: 'Big trail KTM 1290 Super Adventure R com vocação off-road e roda dianteira de 21 polegadas.'
  },
  {
    id: 'ktm-trail-7',
    brandId: 'ktm',
    brand: 'KTM',
    name: '1390 Super Adventure S',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1350 cc',
    power: '190 cv',
    torque: '145 Nm',
    weight: '248 kg',
    seat: '850–870 mm',
    consumption: '5,9 L/100km',
    image: `${BASE_TRAIL}/ktm/mota7.png`,
    summary: 'Big trail KTM 1390 Super Adventure S com motor V-twin de 1350 cc para longas viagens.'
  },

  // CLÁSSICAS — SUZUKI
  {
    id: 'suzuki-classica-1',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'RG500 Gamma',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '498 cc (2T)',
    power: '95 cv',
    torque: '71 Nm',
    weight: '176 kg',
    seat: '785 mm',
    consumption: '6,4 L/100km',
    image: `${BASE_CLASSICAS}/suzuki/mota1.jpg`,
    summary: 'Desportiva clássica Suzuki RG500 Gamma a dois tempos.'
  },
  {
    id: 'suzuki-classica-2',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'GSX-R750 Clássica',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '749 cc',
    power: '100 cv',
    torque: '73 Nm',
    weight: '195 kg',
    seat: '780 mm',
    consumption: '5,6 L/100km',
    image: `${BASE_CLASSICAS}/suzuki/mota2.jpg`,
    summary: 'Clássica Suzuki GSX-R750 de primeira geração.'
  },
  {
    id: 'suzuki-classica-3',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'DR 600 S',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '589 cc',
    power: '44 cv',
    torque: '52 Nm',
    weight: '174 kg',
    seat: '865 mm',
    consumption: '5,2 L/100km',
    image: `${BASE_CLASSICAS}/suzuki/mota3.jpg`,
    summary: 'Trail clássica Suzuki DR 600 S monocilíndrica.'
  },
  {
    id: 'suzuki-classica-4',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'GS 450',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '448 cc',
    power: '44 cv',
    torque: '37 Nm',
    weight: '192 kg',
    seat: '785 mm',
    consumption: '4,8 L/100km',
    image: `${BASE_CLASSICAS}/suzuki/mota4.jpg`,
    summary: 'Clássica Suzuki GS 450 bicilíndrica.'
  },
  {
    id: 'suzuki-classica-5',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'RGV 250 Gamma',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '249 cc (2T)',
    power: '62 cv',
    torque: '41 Nm',
    weight: '139 kg',
    seat: '770 mm',
    consumption: '5,9 L/100km',
    image: `${BASE_CLASSICAS}/suzuki/mota5.jpg`,
    summary: 'Desportiva clássica Suzuki RGV 250 Gamma a dois tempos.'
  },
  {
    id: 'suzuki-classica-6',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'GSX 750',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '748 cc',
    power: '86 cv',
    torque: '69 Nm',
    weight: '226 kg',
    seat: '790 mm',
    consumption: '5,6 L/100km',
    image: `${BASE_CLASSICAS}/suzuki/mota6.jpg`,
    summary: 'Clássica Suzuki GSX 750 de quatro cilindros.'
  },
  {
    id: 'suzuki-classica-7',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'GT 125',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '124 cc (2T)',
    power: '16 cv',
    torque: '14 Nm',
    weight: '122 kg',
    seat: '780 mm',
    consumption: '4,2 L/100km',
    image: `${BASE_CLASSICAS}/suzuki/mota7.jpg`,
    summary: 'Clássica Suzuki GT 125 bicilíndrica a dois tempos.'
  },
  {
    id: 'suzuki-classica-8',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'GS550',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '549 cc',
    power: '50 cv',
    torque: '41 Nm',
    weight: '198 kg',
    seat: '785 mm',
    consumption: '4,8 L/100km',
    image: `${BASE_CLASSICAS}/suzuki/mota8.jpg`,
    summary: 'Clássica Suzuki GS550 de quatro cilindros.'
  },

  // DESPORTIVAS — SUZUKI
  {
    id: 'suzuki-desportiva-1',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'GSX-R1000R',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '999 cc',
    power: '202 cv',
    torque: '118 Nm',
    weight: '203 kg',
    seat: '825 mm',
    consumption: '6,5 L/100km',
    image: `${BASE_DESPORTIVAS}/suzuki/mota1.jpg`,
    summary: 'Superdesportiva Suzuki GSX-R1000R com motor de quatro cilindros em linha.'
  },
  {
    id: 'suzuki-desportiva-2',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'GSX-10R',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '999 cc',
    power: '152 cv',
    torque: '108 Nm',
    weight: '200 kg',
    seat: '825 mm',
    consumption: '6,2 L/100km',
    image: `${BASE_DESPORTIVAS}/suzuki/mota2.png`,
    summary: 'Desportiva Suzuki GSX-10R de quatro cilindros.'
  },
  {
    id: 'suzuki-desportiva-3',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'Hayabusa',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '1340 cc',
    power: '190 cv',
    torque: '150 Nm',
    weight: '264 kg',
    seat: '800 mm',
    consumption: '6,7 L/100km',
    image: `${BASE_DESPORTIVAS}/suzuki/mota3.jpg`,
    summary: 'Suzuki Hayabusa de alta performance e grande cilindrada.'
  },
  {
    id: 'suzuki-desportiva-4',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'Hayabusa',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '1340 cc',
    power: '190 cv',
    torque: '150 Nm',
    weight: '264 kg',
    seat: '800 mm',
    consumption: '6,7 L/100km',
    image: `${BASE_DESPORTIVAS}/suzuki/mota4.jpg`,
    summary: 'Suzuki Hayabusa em esquema cromático azul/branco.'
  },
  {
    id: 'suzuki-desportiva-5',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'GSX-8R',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '776 cc',
    power: '83 cv',
    torque: '78 Nm',
    weight: '205 kg',
    seat: '810 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_DESPORTIVAS}/suzuki/mota5.jpg`,
    summary: 'Desportiva Suzuki GSX-8R com motor bicilíndrico paralelo e carenagem integral.'
  },
  {
    id: 'suzuki-desportiva-6',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'GSX-R125',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '124 cc',
    power: '15 cv',
    torque: '11,6 Nm',
    weight: '137 kg',
    seat: '785 mm',
    consumption: '2,4 L/100km',
    image: `${BASE_DESPORTIVAS}/suzuki/mota6.jpg`,
    summary: 'Desportiva Suzuki GSX-R125 leve e ágil para o dia a dia.'
  },

  // ESTRADA — SUZUKI
  {
    id: 'suzuki-estrada-1',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'SV-7GX',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '645 cc',
    power: '73 cv',
    torque: '64 Nm',
    weight: '211 kg',
    seat: '795 mm',
    consumption: '4,3 L/100km',
    image: `${BASE_ESTRADA}/suzuki/mota1.jpg`,
    summary: 'Suzuki SV-7GX de vocação estradeira e polivalente.'
  },
  {
    id: 'suzuki-estrada-2',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'GSX-8S',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '776 cc',
    power: '83 cv',
    torque: '78 Nm',
    weight: '202 kg',
    seat: '810 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_ESTRADA}/suzuki/mota2.jpg`,
    summary: 'Naked estradeira Suzuki GSX-8S com motor bicilíndrico paralelo de 776 cc.'
  },
  {
    id: 'suzuki-estrada-3',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'GSX-8T',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '776 cc',
    power: '83 cv',
    torque: '78 Nm',
    weight: '201 kg',
    seat: '815 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_ESTRADA}/suzuki/mota3.jpg`,
    summary: 'Suzuki GSX-8T de estilo neo-retro para estrada.'
  },
  {
    id: 'suzuki-estrada-4',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'Estrada Suzuki #4',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '776 cc',
    power: '83 cv',
    torque: '78 Nm',
    weight: '202 kg',
    seat: '810 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_ESTRADA}/suzuki/mota4.jpg`,
    summary: 'Modelo de estrada Suzuki do arquivo de imagens.'
  },
  {
    id: 'suzuki-estrada-5',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'Estrada Suzuki #5',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '776 cc',
    power: '83 cv',
    torque: '78 Nm',
    weight: '203 kg',
    seat: '815 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_ESTRADA}/suzuki/mota5.jpg`,
    summary: 'Modelo de estrada Suzuki do arquivo de imagens.'
  },
  {
    id: 'suzuki-estrada-6',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'GSX-S950',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '999 cc',
    power: '95 cv',
    torque: '92 Nm',
    weight: '214 kg',
    seat: '810 mm',
    consumption: '6,2 L/100km',
    image: `${BASE_ESTRADA}/suzuki/mota6.jpg`,
    summary: 'Suzuki GSX-S950 com motor de quatro cilindros em linha.'
  },
  {
    id: 'suzuki-estrada-7',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'GSX-S1000GT',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '999 cc',
    power: '152 cv',
    torque: '106 Nm',
    weight: '226 kg',
    seat: '810 mm',
    consumption: '6,2 L/100km',
    image: `${BASE_ESTRADA}/suzuki/mota7.jpg`,
    summary: 'Suzuki GSX-S1000GT sport-touring para viagens em estrada.'
  },
  {
    id: 'suzuki-estrada-8',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'GSX-S1000GX',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '999 cc',
    power: '152 cv',
    torque: '106 Nm',
    weight: '232 kg',
    seat: '845 mm',
    consumption: '6,2 L/100km',
    image: `${BASE_ESTRADA}/suzuki/mota8.jpg`,
    summary: 'Suzuki GSX-S1000GX crossover de estrada com posição mais elevada.'
  },
  {
    id: 'suzuki-estrada-9',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'SV650X',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '645 cc',
    power: '73 cv',
    torque: '64 Nm',
    weight: '198 kg',
    seat: '790 mm',
    consumption: '4,2 L/100km',
    image: `${BASE_ESTRADA}/suzuki/mota9.jpg`,
    summary: 'Suzuki SV650X com motor V-twin e estética cafe racer.'
  },

  // SCOOTER — SUZUKI
  {
    id: 'suzuki-scooter-1',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'Avenis 125',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '124 cc',
    power: '8,7 cv',
    torque: '10 Nm',
    weight: '106 kg',
    seat: '780 mm',
    consumption: '1,9 L/100km',
    image: `${BASE_SCOOTER}/suzuki/mota.jpg`,
    summary: 'Scooter urbana Suzuki Avenis 125 leve e ágil.'
  },
  {
    id: 'suzuki-scooter-2',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'Address 125',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '124 cc',
    power: '8,7 cv',
    torque: '10 Nm',
    weight: '105 kg',
    seat: '770 mm',
    consumption: '1,9 L/100km',
    image: `${BASE_SCOOTER}/suzuki/mota1.jpg`,
    summary: 'Scooter Suzuki Address 125 pensada para deslocações diárias.'
  },
  {
    id: 'suzuki-scooter-3',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'Burgman Street 125',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '124 cc',
    power: '8,7 cv',
    torque: '10 Nm',
    weight: '110 kg',
    seat: '780 mm',
    consumption: '1,9 L/100km',
    image: `${BASE_SCOOTER}/suzuki/mota2.jpg`,
    summary: 'Scooter Suzuki Burgman Street 125 com foco no conforto urbano.'
  },

  // TRAIL — SUZUKI
  {
    id: 'suzuki-trail-1',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'V-Strom 650',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '645 cc',
    power: '71 cv',
    torque: '62 Nm',
    weight: '213 kg',
    seat: '835 mm',
    consumption: '4,1 L/100km',
    image: `${BASE_TRAIL}/suzuki/mota1.jpg`,
    summary: 'Suzuki V-Strom 650 com motor V-twin polivalente para estrada e estradões.'
  },
  {
    id: 'suzuki-trail-2',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'V-Strom 800',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '776 cc',
    power: '84 cv',
    torque: '78 Nm',
    weight: '223 kg',
    seat: '825 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_TRAIL}/suzuki/mota2.jpg`,
    summary: 'Suzuki V-Strom 800 com motor bicilíndrico paralelo e jantes de alumínio.'
  },
  {
    id: 'suzuki-trail-3',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'V-Strom 800 DE',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '776 cc',
    power: '84 cv',
    torque: '78 Nm',
    weight: '230 kg',
    seat: '855 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_TRAIL}/suzuki/mota3.jpg`,
    summary: 'Suzuki V-Strom 800 DE com maior aptidão para fora de estrada.'
  },
  {
    id: 'suzuki-trail-4',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'V-Strom 1050',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1037 cc',
    power: '107 cv',
    torque: '100 Nm',
    weight: '242 kg',
    seat: '855 mm',
    consumption: '4,9 L/100km',
    image: `${BASE_TRAIL}/suzuki/mota4.jpg`,
    summary: 'Big trail Suzuki V-Strom 1050 com motor V-twin de 1037 cc.'
  },
  {
    id: 'suzuki-trail-5',
    brandId: 'suzuki',
    brand: 'Suzuki',
    name: 'V-Strom 1050 DE',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '1037 cc',
    power: '107 cv',
    torque: '100 Nm',
    weight: '252 kg',
    seat: '880 mm',
    consumption: '4,9 L/100km',
    image: `${BASE_TRAIL}/suzuki/mota5.jpg`,
    summary: 'Big trail Suzuki V-Strom 1050 DE com roda dianteira de 21 polegadas.'
  },

  // CLÁSSICAS — YAMAHA
  {
    id: 'yamaha-classica-1',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'XT500',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '499 cc',
    power: '33 cv',
    torque: '37 Nm',
    weight: '154 kg',
    seat: '815 mm',
    consumption: '4,2 L/100km',
    image: `${BASE_CLASSICAS}/yamaha/mota1.jpg`,
    summary: 'Clássica Yamaha XT500 monocilíndrica de aventura e estrada.'
  },
  {
    id: 'yamaha-classica-2',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'XJ 600 Diversion',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '598 cc',
    power: '61 cv',
    torque: '52 Nm',
    weight: '201 kg',
    seat: '770 mm',
    consumption: '5,0 L/100km',
    image: `${BASE_CLASSICAS}/yamaha/mota2.jpg`,
    summary: 'Estradeira Yamaha XJ 600 Diversion de quatro cilindros.'
  },
  {
    id: 'yamaha-classica-3',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'FZS 600 Fazer',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '599 cc',
    power: '95 cv',
    torque: '62 Nm',
    weight: '209 kg',
    seat: '790 mm',
    consumption: '5,3 L/100km',
    image: `${BASE_CLASSICAS}/yamaha/mota3.jpg`,
    summary: 'Yamaha FZS 600 Fazer com semi-carenagem e motor de quatro cilindros.'
  },
  {
    id: 'yamaha-classica-4',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'XJR 1300',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '1251 cc',
    power: '98 cv',
    torque: '108 Nm',
    weight: '233 kg',
    seat: '795 mm',
    consumption: '6,0 L/100km',
    image: `${BASE_CLASSICAS}/yamaha/mota4.jpg`,
    summary: 'Muscle-bike clássica Yamaha XJR 1300 com refrigeração a ar e óleo.'
  },
  {
    id: 'yamaha-classica-5',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'XVS Dragstar',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '649 cc',
    power: '40 cv',
    torque: '52 Nm',
    weight: '224 kg',
    seat: '695 mm',
    consumption: '5,0 L/100km',
    image: `${BASE_CLASSICAS}/yamaha/mota5.jpg`,
    summary: 'Cruiser clássica Yamaha XVS Dragstar com motor V-twin.'
  },
  {
    id: 'yamaha-classica-6',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'XV Virago',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '748 cc',
    power: '55 cv',
    torque: '59 Nm',
    weight: '226 kg',
    seat: '715 mm',
    consumption: '5,2 L/100km',
    image: `${BASE_CLASSICAS}/yamaha/mota6.jpg`,
    summary: 'Cruiser clássica Yamaha XV Virago com motor V-twin.'
  },
  {
    id: 'yamaha-classica-7',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'RD 250',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '247 cc (2T)',
    power: '30 cv',
    torque: '27 Nm',
    weight: '154 kg',
    seat: '785 mm',
    consumption: '5,1 L/100km',
    image: `${BASE_CLASSICAS}/yamaha/mota7.jpg`,
    summary: 'Clássica Yamaha RD 250 bicilíndrica a dois tempos.'
  },
  {
    id: 'yamaha-classica-8',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'SR 500',
    category: 'classica',
    categoryLabel: 'Clássicas',
    cc: '499 cc',
    power: '34 cv',
    torque: '37 Nm',
    weight: '168 kg',
    seat: '790 mm',
    consumption: '4,1 L/100km',
    image: `${BASE_CLASSICAS}/yamaha/mota8.jpg`,
    summary: 'Clássica Yamaha SR 500 monocilíndrica de linhas puras.'
  },

  // DESPORTIVAS — YAMAHA
  {
    id: 'yamaha-desportiva-1',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'YZF-R1',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '998 cc',
    power: '200 cv',
    torque: '112,4 Nm',
    weight: '201 kg',
    seat: '855 mm',
    consumption: '6,8 L/100km',
    image: `${BASE_DESPORTIVAS}/yamaha/mota1.jpg`,
    summary: 'Superdesportiva Yamaha YZF-R1 com motor crossplane de 998 cc e eletrónica avançada.'
  },
  {
    id: 'yamaha-desportiva-2',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'YZF-R1M',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '998 cc',
    power: '200 cv',
    torque: '112,4 Nm',
    weight: '202 kg',
    seat: '860 mm',
    consumption: '6,8 L/100km',
    image: `${BASE_DESPORTIVAS}/yamaha/mota2.jpg`,
    summary: 'Yamaha YZF-R1M de vocação de pista com carenagem em carbono e suspensões eletrónicas Öhlins.'
  },
  {
    id: 'yamaha-desportiva-3',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'YZF-R9',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '890 cc',
    power: '119 cv',
    torque: '93 Nm',
    weight: '195 kg',
    seat: '830 mm',
    consumption: '5,0 L/100km',
    image: `${BASE_DESPORTIVAS}/yamaha/mota3.jpg`,
    summary: 'Desportiva Yamaha YZF-R9 com asas aerodinâmicas e comportamento preciso em curva.'
  },
  {
    id: 'yamaha-desportiva-4',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'YZF-R7',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '689 cc',
    power: '73,4 cv',
    torque: '67 Nm',
    weight: '188 kg',
    seat: '835 mm',
    consumption: '4,2 L/100km',
    image: `${BASE_DESPORTIVAS}/yamaha/mota4.jpg`,
    summary: 'Desportiva Yamaha YZF-R7 com motor CP2 bicilíndrico e posição de condução desportiva.'
  },
  {
    id: 'yamaha-desportiva-5',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'YZF-R6',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '599 cc',
    power: '118,4 cv',
    torque: '61,7 Nm',
    weight: '190 kg',
    seat: '850 mm',
    consumption: '6,6 L/100km',
    image: `${BASE_DESPORTIVAS}/yamaha/mota5.jpg`,
    summary: 'Supersport Yamaha YZF-R6 em preto com motor de quatro cilindros em linha de alta rotação.'
  },
  {
    id: 'yamaha-desportiva-6',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'YZF-R9',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '890 cc',
    power: '119 cv',
    torque: '93 Nm',
    weight: '195 kg',
    seat: '830 mm',
    consumption: '5,0 L/100km',
    image: `${BASE_DESPORTIVAS}/yamaha/mota6.jpg`,
    summary: 'Desportiva Yamaha YZF-R9 com motor tricilíndrico CP3 e quadro em alumínio.'
  },
  {
    id: 'yamaha-desportiva-7',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'YZF-R3',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '321 cc',
    power: '42 cv',
    torque: '29,6 Nm',
    weight: '169 kg',
    seat: '780 mm',
    consumption: '3,8 L/100km',
    image: `${BASE_DESPORTIVAS}/yamaha/mota7.jpg`,
    summary: 'Desportiva leve Yamaha YZF-R3 ágil para cidade, estrada e dias de pista.'
  },
  {
    id: 'yamaha-desportiva-8',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'YZF-R125',
    category: 'desportiva',
    categoryLabel: 'Desportivas',
    cc: '124,7 cc',
    power: '15 cv',
    torque: '11,5 Nm',
    weight: '144 kg',
    seat: '820 mm',
    consumption: '2,1 L/100km',
    image: `${BASE_DESPORTIVAS}/yamaha/mota8.jpg`,
    summary: 'Desportiva de 125 cc Yamaha YZF-R125 com estética inspirada na R1.'
  },

  // ESTRADA — YAMAHA
  {
    id: 'yamaha-estrada-1',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'MT-07 Y-AMT',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '689 cc',
    power: '73,4 cv',
    torque: '67 Nm',
    weight: '183 kg',
    seat: '805 mm',
    consumption: '4,2 L/100km',
    image: `${BASE_ESTRADA}/yamaha/2025mt07yamt.jpg`,
    summary: 'Naked Yamaha MT-07 com transmissão automatizada Y-AMT e motor bicilíndrico CP2.'
  },
  {
    id: 'yamaha-estrada-2',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'MT-03',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '321 cc',
    power: '42 cv',
    torque: '29,6 Nm',
    weight: '168 kg',
    seat: '780 mm',
    consumption: '3,8 L/100km',
    image: `${BASE_ESTRADA}/yamaha/mt03.jpg`,
    summary: 'Naked leve Yamaha MT-03 ágil e divertida para uso diário em cidade e estrada.'
  },
  {
    id: 'yamaha-estrada-3',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'MT-07',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '689 cc',
    power: '73,4 cv',
    torque: '67 Nm',
    weight: '184 kg',
    seat: '805 mm',
    consumption: '4,2 L/100km',
    image: `${BASE_ESTRADA}/yamaha/mt07.jpg`,
    summary: 'Hypernaked de média cilindrada Yamaha MT-07 com binário disponível a baixas rotações.'
  },
  {
    id: 'yamaha-estrada-4',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'MT-09 SP',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '890 cc',
    power: '119 cv',
    torque: '93 Nm',
    weight: '194 kg',
    seat: '825 mm',
    consumption: '5,0 L/100km',
    image: `${BASE_ESTRADA}/yamaha/mt09sp.jpg`,
    summary: 'Versão SP da Yamaha MT-09 com suspensões de topo e travagem reforçada para estrada.'
  },
  {
    id: 'yamaha-estrada-5',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'MT-09 Y-AMT',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '890 cc',
    power: '119 cv',
    torque: '93 Nm',
    weight: '193 kg',
    seat: '825 mm',
    consumption: '5,0 L/100km',
    image: `${BASE_ESTRADA}/yamaha/mt09yamt.jpg`,
    summary: 'Yamaha MT-09 Y-AMT com motor tricilíndrico CP3 e sistema de mudança Y-AMT.'
  },
  {
    id: 'yamaha-estrada-6',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'MT-10',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '998 cc',
    power: '165,9 cv',
    torque: '112 Nm',
    weight: '212 kg',
    seat: '835 mm',
    consumption: '6,8 L/100km',
    image: `${BASE_ESTRADA}/yamaha/mt10.jpg`,
    summary: 'Hypernaked de topo Yamaha MT-10 com motor crossplane de 998 cc.'
  },
  {
    id: 'yamaha-estrada-7',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'MT-10 SP',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '998 cc',
    power: '165,9 cv',
    torque: '112 Nm',
    weight: '214 kg',
    seat: '835 mm',
    consumption: '6,8 L/100km',
    image: `${BASE_ESTRADA}/yamaha/mt10sp.jpg`,
    summary: 'Yamaha MT-10 SP com suspensões semi-ativas Öhlins e carenagem inferior.'
  },
  {
    id: 'yamaha-estrada-8',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'MT-125',
    category: 'estrada',
    categoryLabel: 'Estrada',
    cc: '124,7 cc',
    power: '15 cv',
    torque: '11,5 Nm',
    weight: '140 kg',
    seat: '810 mm',
    consumption: '2,1 L/100km',
    image: `${BASE_ESTRADA}/yamaha/mt125.jpg`,
    summary: 'Hypernaked urbana Yamaha MT-125 com design agressivo da família MT.'
  },

  // SCOOTER — YAMAHA
  {
    id: 'yamaha-scooter-1',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'TMAX',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '562 cc',
    power: '47,6 cv',
    torque: '55,7 Nm',
    weight: '218 kg',
    seat: '800 mm',
    consumption: '4,8 L/100km',
    image: `${BASE_SCOOTER}/yamaha/mota1.jpg`,
    summary: 'Maxi-scooter desportiva Yamaha TMAX com comportamento dinâmico em cidade e estrada.'
  },
  {
    id: 'yamaha-scooter-2',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'XMAX 300',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '292 cc',
    power: '28 cv',
    torque: '29 Nm',
    weight: '183 kg',
    seat: '795 mm',
    consumption: '3,3 L/100km',
    image: `${BASE_SCOOTER}/yamaha/mota2.jpg`,
    summary: 'Scooter GT Yamaha XMAX 300 confortável e ágil para deslocações diárias e viagens.'
  },
  {
    id: 'yamaha-scooter-3',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'XMAX 300',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '292 cc',
    power: '28 cv',
    torque: '29 Nm',
    weight: '183 kg',
    seat: '795 mm',
    consumption: '3,3 L/100km',
    image: `${BASE_SCOOTER}/yamaha/mota3.jpg`,
    summary: 'Yamaha XMAX 300 em esquema cromático azul com amplo espaço sob o banco.'
  },
  {
    id: 'yamaha-scooter-4',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'XMAX 125',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '124,7 cc',
    power: '12,2 cv',
    torque: '11,2 Nm',
    weight: '167 kg',
    seat: '795 mm',
    consumption: '2,4 L/100km',
    image: `${BASE_SCOOTER}/yamaha/mota4.jpg`,
    summary: 'Scooter urbana de 125 cc Yamaha XMAX 125 com boa proteção aerodinâmica.'
  },
  {
    id: 'yamaha-scooter-5',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'XMAX 125',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '124,7 cc',
    power: '12,2 cv',
    torque: '11,2 Nm',
    weight: '167 kg',
    seat: '795 mm',
    consumption: '2,4 L/100km',
    image: `${BASE_SCOOTER}/yamaha/mota5.jpg`,
    summary: 'Yamaha XMAX 125 em azul/preto pensada para mobilidade diária confortável.'
  },
  {
    id: 'yamaha-scooter-6',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'XMAX 300 Tech MAX',
    category: 'scooter',
    categoryLabel: 'Scooter',
    cc: '292 cc',
    power: '28 cv',
    torque: '29 Nm',
    weight: '183 kg',
    seat: '795 mm',
    consumption: '3,3 L/100km',
    image: `${BASE_SCOOTER}/yamaha/mota6.jpg`,
    summary: 'Versão Tech MAX da Yamaha XMAX 300 com acabamentos exclusivos e equipamento superior.'
  },

  // TRAIL — YAMAHA
  {
    id: 'yamaha-trail-1',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'Ténéré 700',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '689 cc',
    power: '73,4 cv',
    torque: '68 Nm',
    weight: '205 kg',
    seat: '875 mm',
    consumption: '4,3 L/100km',
    image: `${BASE_TRAIL}/yamaha/mota1.jpg`,
    summary: 'Trail de aventura Yamaha Ténéré 700 com motor CP2 e vocação todo-o-terreno.'
  },
  {
    id: 'yamaha-trail-2',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'Ténéré 700 Rally',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '689 cc',
    power: '73,4 cv',
    torque: '68 Nm',
    weight: '208 kg',
    seat: '910 mm',
    consumption: '4,4 L/100km',
    image: `${BASE_TRAIL}/yamaha/mota2.jpg`,
    summary: 'Yamaha Ténéré 700 Rally com inspiração nos raids e suspensões de longo curso.'
  },
  {
    id: 'yamaha-trail-3',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'Ténéré 700',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '689 cc',
    power: '73,4 cv',
    torque: '68 Nm',
    weight: '205 kg',
    seat: '875 mm',
    consumption: '4,3 L/100km',
    image: `${BASE_TRAIL}/yamaha/mota3.jpg`,
    summary: 'Yamaha Ténéré 700 em decoração azul pronta para viagens longas em estrada e terra.'
  },
  {
    id: 'yamaha-trail-4',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'WR125R',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '124,7 cc',
    power: '15 cv',
    torque: '12,2 Nm',
    weight: '138 kg',
    seat: '930 mm',
    consumption: '2,5 L/100km',
    image: `${BASE_TRAIL}/yamaha/mota4.jpg`,
    summary: 'Trail leve de 125 cc Yamaha WR125R ágil para trilhos e utilização mista.'
  },
  {
    id: 'yamaha-trail-5',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'Tracer 9 GT+',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '890 cc',
    power: '119 cv',
    torque: '93 Nm',
    weight: '227 kg',
    seat: '845–860 mm',
    consumption: '5,0 L/100km',
    image: `${BASE_TRAIL}/yamaha/mota5.jpg`,
    summary: 'Sport-tourer de vocação trail Yamaha Tracer 9 GT+ equipada com malas e tecnologia de viagem.'
  },
  {
    id: 'yamaha-trail-6',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'Tracer 9',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '890 cc',
    power: '119 cv',
    torque: '93 Nm',
    weight: '212 kg',
    seat: '810–825 mm',
    consumption: '5,0 L/100km',
    image: `${BASE_TRAIL}/yamaha/mota6.jpg`,
    summary: 'Yamaha Tracer 9 versátil e dinâmica para viagens de média e longa distância.'
  },
  {
    id: 'yamaha-trail-7',
    brandId: 'yamaha',
    brand: 'Yamaha',
    name: 'Tracer 9 GT',
    category: 'trail',
    categoryLabel: 'Trail',
    cc: '890 cc',
    power: '119 cv',
    torque: '93 Nm',
    weight: '220 kg',
    seat: '810–825 mm',
    consumption: '5,0 L/100km',
    image: `${BASE_TRAIL}/yamaha/mota7.jpg`,
    summary: 'Yamaha Tracer 9 GT orientada para conforto turístico e condução em estrada.'
  }
];

const guides = [
  {
    tag: 'Manutenção',
    title: 'Como cuidar da corrente em 10 minutos',
    excerpt: 'Limpeza, lubrificação e verificação da folga para prolongar a vida do kit de transmissão.',
    content: `
      <p>A corrente é um dos componentes que mais sofre com pó, água e quilómetros. Uma manutenção simples a cada 500 a 800 km faz toda a diferença:</p>
      <ul style="margin: 14px 0 14px 20px; color: #d1d5db;">
        <li><strong>1. Limpeza:</strong> Usa produto próprio para correntes com O-ring/X-ring e uma escova macia para remover massa antiga e areia.</li>
        <li><strong>2. Secagem:</strong> Passa um pano limpo e deixa secar alguns minutos antes de aplicar lubrificante.</li>
        <li><strong>3. Lubrificação:</strong> Aplica na face interna da corrente enquanto rodas a roda traseira à mão.</li>
        <li><strong>4. Folga:</strong> Confirma no manual da mota a folga recomendada (normalmente entre 25 mm e 35 mm).</li>
      </ul>
    `
  },
  {
    tag: 'Guia de Compra',
    title: 'O que verificar antes de comprar mota usada',
    excerpt: 'Pontos essenciais no quadro, suspensões, pneus e histórico para evitar surpresas.',
    content: `
      <p>Antes de fechar negócio numa mota usada, observa sempre estes pontos com calma e à luz do dia:</p>
      <ul style="margin: 14px 0 14px 20px; color: #d1d5db;">
        <li><strong>Arranque a frio:</strong> Pede para não aquecerem a mota antes de chegares; ouve o motor a pegar desde frio.</li>
        <li><strong>Retentores e suspensões:</strong> Verifica se as bainhas da suspensão dianteira têm óleo ou marcas de desgaste.</li>
        <li><strong>Batentes de direção:</strong> Olha para a zona da mesa de direção para despistar quedas fortes.</li>
        <li><strong>Consumíveis:</strong> Pastilhas de travão, discos, pneus (data DOT) e kit de transmissão mostram logo como a mota foi tratada.</li>
      </ul>
    `
  },
  {
    tag: 'Segurança',
    title: 'Equipamento essencial para andar todos os dias',
    excerpt: 'Como escolher capacete, casaco, luvas e calçado sem comprometer conforto nem proteção.',
    content: `
      <p>O asfalto não escolhe se vais fazer 5 km ou 300 km. Investir em equipamento homologado aumenta a segurança e o prazer de condução:</p>
      <ul style="margin: 14px 0 14px 20px; color: #d1d5db;">
        <li><strong>Capacete ECE 22.06:</strong> Integral ou modular bem ajustado à cabeça, sem folgas laterais.</li>
        <li><strong>Casaco com proteções CE:</strong> Ombros, cotovelos e espaço para proteção dorsal, com ventilação para o verão.</li>
        <li><strong>Luvas reforçadas:</strong> As mãos são o primeiro ponto de apoio numa queda — usa sempre luvas com proteção nos nós dos dedos e palma.</li>
        <li><strong>Calçado apropriado:</strong> Botas ou sapatilhas de motociclismo com reforço no tornozelo e na zona do seletor de mudanças.</li>
      </ul>
    `
  }
];

function parseCcNumber(ccStr) {
  if (!ccStr) return null;
  if (/el[eé]trico/i.test(ccStr)) {
    const eqMatch = String(ccStr).replace(',', '.').match(/([\d.]+)\s*cc/i);
    return eqMatch ? parseFloat(eqMatch[1]) : 0;
  }
  const match = String(ccStr).replace(',', '.').match(/([\d.]+)\s*cc/i);
  return match ? parseFloat(match[1]) : null;
}

function parsePowerKw(powerStr) {
  if (!powerStr) return null;
  const kwMatch = String(powerStr).replace(',', '.').match(/([\d.]+)\s*kw/i);
  if (kwMatch) return parseFloat(kwMatch[1]);
  const cvMatch = String(powerStr).replace(',', '.').match(/([\d.]+)\s*cv/i);
  if (cvMatch) return parseFloat(cvMatch[1]) * 0.735499;
  return null;
}

function getRequiredLicense(bike) {
  if (bike.license) return bike.license;

  const cc = parseCcNumber(bike.cc);
  const kw = parsePowerKw(bike.power);

  if (cc !== null && cc <= 50 && (kw === null || kw <= 4.1)) {
    return 'AM';
  }
  if (cc !== null && cc <= 125 && (kw === null || kw <= 11.2)) {
    return 'A1';
  }
  if (kw !== null && kw <= 35.1) {
    return 'A2';
  }
  return 'A';
}

function getLicenseDetail(license) {
  switch (license) {
    case 'AM':
      return 'AM (desde 14/16 anos — até 50 cm³ / ≤ 45 km/h; também coberta por A1, A2, A ou B)';
    case 'A1':
      return 'A1 (desde 16 anos — até 125 cm³ e ≤ 11 kW; também com A2/A ou Carta B aos 25+ anos / com AM)';
    case 'A2':
      return 'A2 (desde 18 anos — até 35 kW; também coberta por A)';
    case 'A':
    default:
      return 'A (desde 24 anos, ou 20 anos com 2 anos de A2 — sem limite)';
  }
}

const brandsGrid = document.getElementById('brandsGrid');
const categoryFilters = document.getElementById('categoryFilters');
const bikesGrid = document.getElementById('bikesGrid');
const flowStatus = document.getElementById('flowStatus');
const showAllBtn = document.getElementById('showAllBtn');
const searchInput = document.getElementById('searchInput');
const bikeSelectA = document.getElementById('bikeSelectA');
const bikeSelectB = document.getElementById('bikeSelectB');
const compareBoard = document.getElementById('compareBoard');
const guidesGrid = document.getElementById('guidesGrid');
const modal = document.getElementById('detailModal');
const modalBody = document.getElementById('modalBody');
const closeModalBtn = document.getElementById('closeModal');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const brandsCountEl = document.getElementById('brandsCount');
const stylesCountEl = document.getElementById('stylesCount');

let selectedBrand = null;
let selectedCategory = null;
let showAllMode = true;

function updateHeroCounts() {
  const uniqueStyles = new Set(bikes.map(b => b.category || b.categoryLabel));
  if (brandsCountEl) brandsCountEl.textContent = String(brands.length);
  if (stylesCountEl) stylesCountEl.textContent = String(uniqueStyles.size);
}

function handleImgError(img, label) {
  img.onerror = null;
  img.src = `https://placehold.co/900x550/181b23/ff4d1c?text=${encodeURIComponent(label)}`;
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

function renderBrands() {
  if (!brandsGrid) return;
  brandsGrid.innerHTML = brands.map(brand => `
    <button type="button" class="brand-card ${selectedBrand === brand.id ? 'active' : ''}" data-brand="${brand.id}">
      <img src="${brand.logo}" alt="Símbolo ${brand.name}" onerror="handleImgError(this, '${brand.name}')">
      <span>${brand.name}</span>
    </button>
  `).join('');

  document.querySelectorAll('.brand-card').forEach(card => {
    card.addEventListener('click', () => {
      selectedBrand = card.dataset.brand;
      showAllMode = false;
      const brandBikes = bikes.filter(b => b.brandId === selectedBrand);
      const uniqueCats = [...new Map(brandBikes.map(b => [b.category, b.categoryLabel])).entries()];
      selectedCategory = uniqueCats.length > 0 ? uniqueCats[0][0] : null;
      renderBrands();
      renderBrandCategories(uniqueCats);
      renderBikes();
    });
  });
}

function renderBrandCategories(categoriesList) {
  if (!categoryFilters) return;
  if (!selectedBrand) {
    categoryFilters.innerHTML = '';
    return;
  }

  const brandObj = brands.find(b => b.id === selectedBrand);
  if (!categoriesList || categoriesList.length === 0) {
    categoryFilters.innerHTML = `<p style="color: var(--muted);">Ainda não há motas registadas para ${brandObj ? brandObj.name : ''}.</p>`;
    return;
  }

  categoryFilters.innerHTML = categoriesList.map(([catKey, catLabel]) => `
    <button type="button" class="filter-btn ${selectedCategory === catKey ? 'active' : ''}" data-category="${catKey}">
      ${catLabel}
    </button>
  `).join('');

  categoryFilters.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      selectedCategory = btn.dataset.category;
      renderBrandCategories(categoriesList);
      renderBikes();
    });
  });
}

function renderBikes() {
  if (!bikesGrid || !flowStatus) return;
  const term = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const brandObj = brands.find(b => b.id === selectedBrand);

  let list = bikes;
  if (!showAllMode && selectedBrand) {
    list = list.filter(b => b.brandId === selectedBrand);
    if (selectedCategory) {
      list = list.filter(b => b.category === selectedCategory);
    }
  }

  if (term) {
    list = bikes.filter(b => {
      const lic = getRequiredLicense(b).toLowerCase();
      return (
        b.name.toLowerCase().includes(term) ||
        b.brand.toLowerCase().includes(term) ||
        b.categoryLabel.toLowerCase().includes(term) ||
        lic.includes(term)
      );
    });
  }

  if (term) {
    flowStatus.innerHTML = `A mostrar resultados da pesquisa: <strong>${searchInput.value}</strong>`;
  } else if (showAllMode || !selectedBrand) {
    flowStatus.innerHTML = `A mostrar <strong>todas as motas</strong>. Clica num símbolo acima para filtrar por marca e categoria.`;
  } else {
    const catLabel = list[0]?.categoryLabel || selectedCategory || '';
    flowStatus.innerHTML = `Marca: <strong>${brandObj ? brandObj.name : ''}</strong> ${catLabel ? `→ Categoria: <strong>${catLabel}</strong>` : ''}`;
  }

  if (list.length === 0) {
    bikesGrid.innerHTML = `<p style="color:#9ca3af; grid-column: 1 / -1;">Nenhuma mota encontrada nesta seleção.</p>`;
    return;
  }

  bikesGrid.innerHTML = list.map(bike => {
    const license = getRequiredLicense(bike);
    return `
      <article class="bike-card">
        <div class="bike-img-wrap">
          <img src="${bike.image}" alt="${bike.brand} ${bike.name}" loading="lazy" onerror="handleImgError(this, '${bike.brand} ${bike.name}')">
          <span class="bike-cat-tag">${bike.categoryLabel}</span>
        </div>
        <div class="bike-body">
          <span class="bike-brand">${bike.brand}</span>
          <h3>${bike.name}</h3>
          <div class="bike-specs-mini">
            <div><span>Motor</span><strong>${bike.cc}</strong></div>
            <div><span>Potência</span><strong>${bike.power}</strong></div>
            <div><span>Carta</span><strong>${license}</strong></div>
          </div>
          <button class="btn btn-secondary" onclick="openBikeModal('${bike.id}')">Ver Tudo</button>
        </div>
      </article>
    `;
  }).join('');
}

if (showAllBtn) {
  showAllBtn.addEventListener('click', () => {
    selectedBrand = null;
    selectedCategory = null;
    showAllMode = true;
    if (searchInput) searchInput.value = '';
    renderBrands();
    renderBrandCategories([]);
    renderBikes();
  });
}

if (searchInput) {
  searchInput.addEventListener('input', renderBikes);
}

window.openBikeModal = function(id) {
  const bike = bikes.find(b => b.id === id);
  if (!bike || !modal || !modalBody) return;

  const license = getRequiredLicense(bike);
  const licenseDetail = getLicenseDetail(license);

  modalBody.innerHTML = `
    <img src="${bike.image}" alt="${bike.brand} ${bike.name}" class="modal-img" onerror="handleImgError(this, '${bike.brand} ${bike.name}')">
    <span class="badge">${bike.brand} · ${bike.categoryLabel} · Carta ${license}</span>
    <h2 style="font-size: 1.9rem; margin-bottom: 8px;">${bike.brand} ${bike.name}</h2>
    <p style="color: #d1d5db; font-size: 0.95rem;">${bike.summary}</p>
    <div class="spec-table">
      <div class="spec-item"><span>Marca</span><strong>${bike.brand}</strong></div>
      <div class="spec-item"><span>Estilo / Categoria</span><strong>${bike.categoryLabel}</strong></div>
      <div class="spec-item"><span>Carta Necessária</span><strong>${licenseDetail}</strong></div>
      <div class="spec-item"><span>Cilindrada</span><strong>${bike.cc}</strong></div>
      <div class="spec-item"><span>Potência Máxima</span><strong>${bike.power}</strong></div>
      <div class="spec-item"><span>Binário Máximo</span><strong>${bike.torque}</strong></div>
      <div class="spec-item"><span>Peso em Ordem de Marcha</span><strong>${bike.weight}</strong></div>
      <div class="spec-item"><span>Altura do Assento</span><strong>${bike.seat}</strong></div>
      <div class="spec-item"><span>Consumo / Autonomia</span><strong>${bike.consumption}</strong></div>
    </div>
  `;
  modal.classList.add('open');
};

function initCompare() {
  if (!bikes.length || !bikeSelectA || !bikeSelectB) return;
  const options = bikes.map(b => `<option value="${b.id}">${b.brand} ${b.name} (${b.categoryLabel} · Carta ${getRequiredLicense(b)})</option>`).join('');
  bikeSelectA.innerHTML = options;
  bikeSelectB.innerHTML = options;
  if (bikes.length > 1) bikeSelectB.selectedIndex = 1;
  renderCompare();
}

function renderCompare() {
  if (!bikeSelectA || !bikeSelectB || !compareBoard) return;
  const a = bikes.find(b => b.id === bikeSelectA.value);
  const b = bikes.find(b => b.id === bikeSelectB.value);
  if (!a || !b) return;

  const licA = getRequiredLicense(a);
  const licB = getRequiredLicense(b);

  compareBoard.innerHTML = `
    <div class="compare-header">
      <div class="compare-bike-preview">
        <img src="${a.image}" alt="${a.brand} ${a.name}" onerror="handleImgError(this, '${a.brand} ${a.name}')">
        <h3>${a.brand} ${a.name}</h3>
      </div>
      <div class="compare-bike-preview">
        <img src="${b.image}" alt="${b.brand} ${b.name}" onerror="handleImgError(this, '${b.brand} ${b.name}')">
        <h3>${b.brand} ${b.name}</h3>
      </div>
    </div>
    <div class="compare-row"><span class="val-left">${a.brand}</span><span class="spec-label">Marca</span><span class="val-right">${b.brand}</span></div>
    <div class="compare-row"><span class="val-left">${a.categoryLabel}</span><span class="spec-label">Estilo</span><span class="val-right">${b.categoryLabel}</span></div>
    <div class="compare-row"><span class="val-left">Carta ${licA}</span><span class="spec-label">Carta Necessária</span><span class="val-right">Carta ${licB}</span></div>
    <div class="compare-row"><span class="val-left">${a.cc}</span><span class="spec-label">Cilindrada</span><span class="val-right">${b.cc}</span></div>
    <div class="compare-row"><span class="val-left">${a.power}</span><span class="spec-label">Potência</span><span class="val-right">${b.power}</span></div>
    <div class="compare-row"><span class="val-left">${a.torque}</span><span class="spec-label">Binário</span><span class="val-right">${b.torque}</span></div>
    <div class="compare-row"><span class="val-left">${a.weight}</span><span class="spec-label">Peso</span><span class="val-right">${b.weight}</span></div>
    <div class="compare-row"><span class="val-left">${a.seat}</span><span class="spec-label">Assento</span><span class="val-right">${b.seat}</span></div>
    <div class="compare-row"><span class="val-left">${a.consumption}</span><span class="spec-label">Consumo</span><span class="val-right">${b.consumption}</span></div>
  `;
}

if (bikeSelectA) bikeSelectA.addEventListener('change', renderCompare);
if (bikeSelectB) bikeSelectB.addEventListener('change', renderCompare);

function renderGuides() {
  if (!guidesGrid) return;
  guidesGrid.innerHTML = guides.map((guide, index) => `
    <article class="guide-card">
      <div>
        <span class="guide-tag">${guide.tag}</span>
        <h3>${guide.title}</h3>
        <p>${guide.excerpt}</p>
      </div>
      <button class="btn btn-secondary" onclick="openGuideModal(${index})">Ler Guia</button>
    </article>
  `).join('');
}

window.openGuideModal = function(index) {
  const guide = guides[index];
  if (!guide || !modal || !modalBody) return;

  modalBody.innerHTML = `
    <span class="badge">${guide.tag}</span>
    <h2 style="font-size: 1.8rem; margin-bottom: 14px;">${guide.title}</h2>
    <div style="font-size: 0.96rem; line-height: 1.7;">${guide.content}</div>
  `;
  modal.classList.add('open');
};

if (closeModalBtn && modal) {
  closeModalBtn.addEventListener('click', () => modal.classList.remove('open'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });
}

updateHeroCounts();
renderBrands();
renderBikes();
initCompare();
renderGuides();