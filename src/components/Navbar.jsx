import { NavLink } from 'react-router-dom';

const navItems = [
  { to: '/', label: 'Asosiy' },
  { to: '/synthetic', label: 'Sintetik' },
  { to: '/natural', label: 'Tabiiy' },
  { to: '/special', label: 'Maxsus' },
];

function Navbar() {
  return (
    <nav className="flex gap-1 bg-white/[0.06] backdrop-blur-xl rounded-xl p-1.5 mb-3.5 border border-white/[0.08]">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex-1 text-center no-underline text-[0.82rem] font-semibold
             px-2.5 py-2.5 rounded-[9px] tracking-wide
             transition-all duration-250 ease-[cubic-bezier(0.4,0,0.2,1)]
             ${
               isActive
                 ? 'text-white bg-gradient-to-br from-card-header to-[#8a8ae0] shadow-[0_4px_14px_rgba(108,108,200,0.4)]'
                 : 'text-white/55 hover:text-white/85 hover:bg-nav-hover'
             }`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default Navbar;
