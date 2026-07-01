/**
 * ProductSection — Reusable section with identical card design.
 * Accepts products array as prop for different content per container.
 *
 * @param {Object} props
 * @param {Array} props.products - Array of product objects
 */
function ProductSection({ products }) {
  return (
    <section className="flex flex-col items-center p-6 space-y-5 w-full max-w-md mx-auto">
      {products.map((product) => (
        <div key={product.id} className="w-full flex flex-col gap-0">
          {/* Title header bar */}
          <div className="bg-card-header rounded-t-xl px-5 py-2.5 text-center border-2 border-b-0 border-card-border">
            <span className="text-white font-bold text-[0.95rem] tracking-wide">
              {product.titleBold}
            </span>
            <span className="text-title-light font-normal text-[0.88rem] ml-1">
              {product.titleLight}
            </span>
          </div>

          {/* Content body */}
          <div className="bg-card-body rounded-b-xl px-4 py-4 flex items-start gap-4 border-2 border-t-0 border-card-border">
            {/* Image box */}
            <div className="w-[110px] h-[110px] rounded-lg overflow-hidden border-[3px] border-white/85 shadow-lg flex-shrink-0 bg-white">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
              />
            </div>

            {/* Specs list */}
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
      ))}
    </section>
  );
}

export default ProductSection;
