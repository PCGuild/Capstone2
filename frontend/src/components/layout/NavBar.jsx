import { Link, NavLink } from 'react-router-dom';
import {
  IoCartOutline,
  IoChatbubbleEllipsesOutline,
  IoPersonOutline,
  IoSearchOutline,
} from 'react-icons/io5';
import DarkMode from '../common/DarkMode.jsx';

const navLinkClass = ({ isActive }) =>
  `whitespace-nowrap text-[17px] transition-colors hover:text-[#0783f9] ${
    isActive ? 'text-[#0783f9]' : 'text-[#111]'
  }`;

function NavBar() {
  const handleSearch = (event) => event.preventDefault();

  return (
    <header className="w-full bg-[#fdfdfd]">
      <div className="mx-auto flex py-6 w-full max-w-360 items-center justify-between gap-5 px-5 sm:px-8 lg:px-[6.4%]">
        <Link className="shrink-0 text-2xl font-bold tracking-[-0.7px]" to="/" aria-label="PCGuild home">
          <span className="text-[#0783f9]">PC</span><span className="text-black">Guild</span>
        </Link>

        <nav className="hidden font-medium text-[20px] flex-1 items-center justify-center gap-7 md:flex" aria-label="Main navigation">
          <NavLink className={navLinkClass} to="/" end>Home</NavLink>
          <NavLink className={navLinkClass} to="/categories">Categories</NavLink>
          <NavLink className={navLinkClass} to="/brands">Brands</NavLink>
          <NavLink className={navLinkClass} to="/shop">Shop</NavLink>
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <form 
            className="hidden w-[clamp(300px,24vw,245px)] md:block" 
            role="search" 
            onSubmit={handleSearch}
          >
            <label className="flex h-7.25 items-center gap-1.5 rounded-full border border-[#aaa] px-2 text-[#888] focus-within:border-[#0783f9]">
              <IoSearchOutline className="shrink-0 text-[16px]" aria-hidden="true" />
              <input
                type="search"
                placeholder="Search for Product, Brand and More"
                aria-label="Search for products and brands"
                className="
                  min-w-0 flex-1 border-0 bg-transparent
                  text-sm text-[#222] outline-none placeholder:text-[#aaa]
                "
              />
            </label>
          </form>

          <DarkMode />

          <NavLink 
            className={(props) =>
              `flex h-9 w-9 items-center justify-center rounded-full text-[23px] hover:bg-gray-100 ${navLinkClass(props)}`
            }
            to="/messages" 
            aria-label="Messages"
          >
            <IoChatbubbleEllipsesOutline />
          </NavLink>
          <NavLink className={(props) =>
              `flex h-9 w-9 items-center justify-center rounded-full text-[23px] hover:bg-gray-100 ${navLinkClass(props)}`
            }
            to="/account" 
            aria-label="Account"
          >
            <IoPersonOutline />
          </NavLink>
          <NavLink className={(props) =>
              `flex h-9 w-9 items-center justify-center rounded-full text-[23px] hover:bg-gray-100 ${navLinkClass(props)}`
            }
            to="/cart" 
            aria-label="Shopping cart"
          >
            <IoCartOutline />
          </NavLink>
        </div>
      </div>
    </header>
  );
}

export default NavBar;
