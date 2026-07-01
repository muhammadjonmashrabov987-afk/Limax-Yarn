import nylonImg from '../assets/nylon.png';
import dtyImg from '../assets/dty.png';
import latexImg from '../assets/latex.png';

/**
 * Product data for the Mahsulotlar section.
 * Images can be replaced with backend API URLs in the future.
 *
 * @typedef {Object} Product
 * @property {number} id - Unique product identifier
 * @property {string} titleBold - Product main name (bold, white)
 * @property {string} titleLight - Product subtitle (lighter color)
 * @property {string} image - Image source (local asset or API URL)
 * @property {string} imageAlt - Accessible image description
 * @property {string[]} specs - Available product sizes/specifications
 */
const products = [
  {
    id: 1,
    titleBold: 'Полиамид',
    titleLight: '(Нейлон)',
    image: nylonImg,
    imageAlt: 'Industrial nylon polyamide yarn cone in white and silver tones',
    specs: ['40D/1', '40D/2', '70D/1', '70D/2', '75D/2'],
  },
  {
    id: 2,
    titleBold: 'DTY',
    titleLight: '(Полиэфир)',
    image: dtyImg,
    imageAlt: 'DTY polyester yarn cones in deep purple and maroon colors',
    specs: ['75D/36F', '100D/36F', '150D/48F', '300D/96F'],
  },
  {
    id: 3,
    titleBold: 'Резинка',
    titleLight: '(Латекс)',
    image: latexImg,
    imageAlt: 'Bright green latex rubber elastic yarn cone',
    specs: ['110#', '100/75/75'],
  },
];

export default products;
