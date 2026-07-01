import viscoseImg from '../assets/viscose.png';
import metallicImg from '../assets/metallic.png';
import coveredImg from '../assets/covered.png';

const products4 = [
  {
    id: 1,
    titleBold: 'Вискоза',
    titleLight: '(Район)',
    image: viscoseImg,
    imageAlt: 'Vibrant viscose rayon yarn spools',
    specs: ['75D/36F', '100D/36F', '120D/30F', '150D/48F'],
  },
  {
    id: 2,
    titleBold: 'Люрекс',
    titleLight: '(Металлик)',
    image: metallicImg,
    imageAlt: 'Silver and gold metallic lurex yarn spools',
    specs: ['MX', 'MS', 'MH', 'ST/L 75D', 'ST/L 150D'],
  },
  {
    id: 3,
    titleBold: 'Каверед ип',
    titleLight: '(Covered Yarn)',
    image: coveredImg,
    imageAlt: 'Black and white covered elastic yarn spools',
    specs: ['SCY 2075', 'SCY 3075', 'DCY 2075', 'DCY 4075'],
  },
];

export default products4;
