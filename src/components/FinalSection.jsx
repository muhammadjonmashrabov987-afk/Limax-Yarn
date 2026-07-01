import { HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';
import { FaInstagram, FaTelegramPlane } from 'react-icons/fa';
import spandexImg from '../assets/spandex.png';
import tubes1Img from '../assets/tubes1.png';
import tubes2Img from '../assets/tubes2.png';
import tubes3Img from '../assets/tubes3.png';

const spandexSpecs = {
  col1: ['15D/55', '15D/70', '15D/75', '20D/70', '30D/70'],
  col2: ['30D/75', '40D/70', '40D/75'],
};

const tubeImages = [
  { src: tubes1Img, alt: 'Karton vtulkalar — silindrsimon' },
  { src: tubes2Img, alt: 'Karton vtulkalar — konussimon' },
  { src: tubes3Img, alt: 'Karton vtulkalar — turli o\'lchamda' },
];

/**
 * FinalSection — Oxirgi konteyner tarkibi:
 * 1. Спандекс (Эластан) — 2 ustunli specs
 * 2. Картонные втулки — 3 ta rasm
 * 3. Footer — kontakt ma'lumotlari + logo
 */
function FinalSection() {
  return (
    <section className="flex flex-col items-center p-6 space-y-5 w-full max-w-md mx-auto">

      {/* ======================== */}
      {/* Спандекс (Эластан) Card  */}
      {/* ======================== */}
      <div className="w-full flex flex-col gap-0">
        {/* Title header bar */}
        <div className="bg-card-header rounded-t-xl px-5 py-2.5 text-center border-2 border-b-0 border-card-border">
          <span className="text-white font-bold text-[0.95rem] tracking-wide">
            Спандекс
          </span>
          <span className="text-title-light font-normal text-[0.88rem] ml-1">
            (Эластан)
          </span>
        </div>

        {/* Content body */}
        <div className="bg-card-body rounded-b-xl px-4 py-4 flex items-start gap-4 border-2 border-t-0 border-card-border">
          {/* Image box */}
          <div className="w-[110px] h-[110px] rounded-lg overflow-hidden border-[3px] border-white/85 shadow-lg flex-shrink-0 bg-white">
            <img
              src={spandexImg}
              alt="Blue spandex elastane yarn spools"
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>

          {/* Specs — 2 columns */}
          <div className="flex gap-6 pt-1">
            <ul className="flex flex-col gap-1">
              {spandexSpecs.col1.map((spec) => (
                <li
                  key={spec}
                  className="text-white font-semibold text-[0.95rem] tracking-wider transition-all duration-200 hover:text-indigo-200 hover:translate-x-1"
                >
                  {spec}
                </li>
              ))}
            </ul>
            <ul className="flex flex-col gap-1">
              {spandexSpecs.col2.map((spec) => (
                <li
                  key={spec}
                  className="text-white font-semibold text-[0.95rem] tracking-wider transition-all duration-200 hover:text-indigo-200 hover:translate-x-1"
                >
                  {spec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* ======================== */}
      {/* Картонные втулки Card    */}
      {/* ======================== */}
      <div className="w-full flex flex-col gap-0">
        {/* Title header bar */}
        <div className="bg-card-header rounded-t-xl px-5 py-2.5 text-center border-2 border-b-0 border-card-border">
          <span className="text-white font-bold text-[0.95rem] tracking-wide">
            Картонные втулки
          </span>
        </div>

        {/* Content body — 3 images */}
        <div className="bg-card-body rounded-b-xl px-4 py-4 flex items-center justify-center gap-3 border-2 border-t-0 border-card-border">
          {tubeImages.map((img, index) => (
            <div
              key={index}
              className="w-[100px] h-[100px] rounded-lg overflow-hidden border-[3px] border-white/85 shadow-lg bg-white"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>

      {/* ======================== */}
      {/* Footer                   */}
      {/* ======================== */}
      <footer className="w-full pt-4 border-t border-gray-200">
        <div className="flex items-start justify-between gap-4">
          {/* Contact info */}
          <div className="flex flex-col gap-2.5 text-[0.78rem] text-gray-600 leading-snug">
            {/* Instagram */}
            <div className="flex items-center gap-2">
              <FaInstagram className="w-4 h-4 text-card-header flex-shrink-0" aria-hidden="true" />
              <p>
                <span className="font-bold text-gray-700">Instagram:</span>{' '}
                <a
                  href="https://instagram.com/limax_yarn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-card-header hover:underline"
                >
                  @limax_yarn
                </a>
              </p>
            </div>

            {/* Telegram */}
            <div className="flex items-center gap-2">
              <FaTelegramPlane className="w-4 h-4 text-card-header flex-shrink-0" aria-hidden="true" />
              <p>
                <span className="font-bold text-gray-700">Telegram:</span>{' '}
                <a
                  href="https://t.me/limax_max"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-card-header hover:underline"
                >
                  @limax_max
                </a>
              </p>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-2">
              <HiOutlinePhone className="w-4 h-4 text-card-header flex-shrink-0" aria-hidden="true" />
              <p>
                <span className="font-bold text-gray-700">Телефоны:</span>{' '}
                <a href="tel:+998974505552" className="text-card-header hover:underline">
                  +998 97 450 55 52
                </a>
              </p>
            </div>

            {/* Address */}
            <div className="flex items-start gap-2">
              <HiOutlineLocationMarker className="w-4 h-4 text-card-header flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                <span className="font-bold text-gray-700">Адрес:</span>{' '}
                Республика Узбекистан, Ташкентская область, г. Ангрен, МФЙ «Истиклол», 6/4 даха
              </p>
            </div>
          </div>

          {/* LIMAX YARN Logo */}
          <div className="flex-shrink-0 flex flex-col items-center pt-2">
            <svg
              width="70"
              height="50"
              viewBox="0 0 70 50"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Limax Yarn logo"
              role="img"
            >
              {/* Mountain shapes */}
              <polygon points="25,40 35,10 45,40" fill="#2c3e7a" />
              <polygon points="38,40 48,15 58,40" fill="#5a6abf" />
              <polygon points="12,40 22,18 32,40" fill="#3a4a8a" />
            </svg>
            <span className="text-[1rem] font-extrabold tracking-[0.15em] text-[#2c3e7a] leading-none mt-1">
              LIMAX
            </span>
            <span className="text-[0.7rem] font-bold tracking-[0.3em] text-card-header leading-none mt-0.5">
              YARN
            </span>
          </div>
        </div>
      </footer>
    </section>
  );
}

export default FinalSection;
