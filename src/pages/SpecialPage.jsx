import metallicImg from '../assets/metallic.png';
import polypropyleneImg from '../assets/polypropylene.png';
import coveredImg from '../assets/covered.png';

const products = [
  {
    id: 1,
    titleBold: 'Люрекс',
    titleLight: '(Металлик)',
    image: metallicImg,
    imageAlt: 'Silver and gold metallic lurex yarn spools',
    specs: ['MX', 'MS', 'MH', 'ST/L 75D', 'ST/L 150D'],
  },
  {
    id: 2,
    titleBold: 'Полипропилен',
    titleLight: '(PP)',
    image: polypropyleneImg,
    imageAlt: 'Orange polypropylene yarn spools',
    specs: ['150D/48F', '300D/96F', '450D/144F', '600D/192F', '900D/288F'],
  },
  {
    id: 3,
    titleBold: 'Каверед ип',
    titleLight: '(Covered Yarn)',
    image: coveredImg,
    imageAlt: 'Black and white covered elastic yarn spools',
    specs: ['SCY 2075', 'SCY 3075', 'DCY 2075', 'DCY 4075', 'ACY 2075'],
  },
];

function ProductCard({ product }) {
  return (
    <div className="flex flex-col gap-0">
      <div className="bg-card-header rounded-t-xl px-5 py-2.5 text-center border-2 border-b-0 border-card-border">
        <span className="text-white font-bold text-[0.95rem] tracking-wide">
          {product.titleBold}
        </span>
        <span className="text-title-light font-normal text-[0.88rem] ml-1">
          {product.titleLight}
        </span>
      </div>
      <div className="bg-card-body rounded-b-xl px-4 py-4 flex items-start gap-4 border-2 border-t-0 border-card-border">
        <div className="w-[110px] h-[110px] rounded-lg overflow-hidden border-[3px] border-white/85 shadow-lg flex-shrink-0 bg-white">
          <img
            src={product.image}
            alt={product.imageAlt}
            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
        <ul className="flex flex-col gap-1 pt-1">
          {product.specs.map((spec, index) => (
            <li
              key={index}
              className="text-white font-semibold text-[0.95rem] tracking-wider transition-all duration-200 hover:text-indigo-200 hover:translate-x-1"
            >
              {spec}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SpecialPage() {
  return (
    <section className="flex flex-col items-center p-6 space-y-5 w-full max-w-md mx-auto animate-[fadeSlideUp_0.4s_ease_both]">
      {products.map((product) => (
        <div key={product.id} className="w-full">
          <ProductCard product={product} />
        </div>
      ))}
    </section>
  );
}

export default SpecialPage;
