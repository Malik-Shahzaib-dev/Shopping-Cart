import React from "react";
import { ShoppingBag } from "lucide-react";
import { Menu} from "lucide-react";
import { Link } from "react-router-dom";
const Header = () => {
  const meniItems = [
    { name: "Home", url : "/" },
    { name: "Shop", url:"/shop" },
    { name: "About",url:"/about" },
    { name: "Contact",url:"/contact" },
    { name: "Pages" ,url:"/pages"},
  ];
  return (
    <>
      <header className="fixed z-50 w-full bg-gray-200  flex justify-around p-6 items-center shadow-lg ">
        <div>
          <img src="./logo.png" alt="logo" />
        </div>

        <div className="flex gap-18 items-center">
          <ul className="hidden gap-3 md:flex">
            {meniItems.map((item, index) => (
              <li key={index}>
                <Link to={item.url}
                  className="text-[18px] active:text-green-600 active:border-b-2 hover:border-b-2 duration-75 font-medium"
                  href={item.url}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
          <a href="">
            <ShoppingBag  size={35} className=" hidden md:block" />
          </a>
        </div>
        <Menu className="block md:hidden
        " />
      </header>
    </>
  );
};

export default Header;
