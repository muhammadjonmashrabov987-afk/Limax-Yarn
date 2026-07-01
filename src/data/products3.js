import spandexImg from '../assets/spandex.png';
import polyesterImg from '../assets/polyester.png';
import cottonImg from '../assets/cotton.png';

const products3 = [
  {
    id: 1,
    titleBold: 'Спандекс',
    titleLight: '(Лайкра)',
    image: spandexImg,
    imageAlt: 'Transparent spandex lycra yarn spool',
    specs: ['20D', '30D', '40D', '70D', '140D'],
  },
  {
    id: 2,
    titleBold: 'Полиэстер',
    titleLight: '(FDY)',
    image: polyesterImg,
    imageAlt: 'White polyester FDY yarn spool',
    specs: ['75D/36F', '100D/36F', '150D/48F', '300D/96F'],
  },
  {
    id: 3,
    titleBold: 'Хлопок',
    titleLight: '(Пахта)',
    image: cottonImg,
    imageAlt: 'Natural cotton yarn spool in beige color',
    specs: ['20/1', '30/1', '40/1', '60/1'],
  },
];

export default products3;
