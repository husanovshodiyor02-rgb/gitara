import React, { useState } from "react";
import Nav1 from "../assets/img/nav1.svg";
import Nav2 from "../assets/img/nav2.svg";
import Nav3 from "../assets/img/nav3.svg";
import Nav4 from "../assets/img/nav4.svg";
import Nav5 from "../assets/img/nav5.svg";
import Nav6 from "../assets/img/nav6.svg";
import Nav7 from "../assets/img/nav7.png";
import Poisk from "../assets/img/poisk.png";
import Logo from "../assets/img/logo.svg";
import Like from "../assets/img/like.png";
import Korzina from "../assets/img/korzina.png";
import { NavLink } from "react-router-dom";

const Header = () => {
    const [open, setOpen] = useState(false);

    const navLinkStyle = ({ isActive }) =>
        `
          font-normal text-sm text-center relative inline-block 
          after:absolute after:bottom-0 after:left-0 after:h-[2px] 
          after:bg-gray-400 after:transition-all after:duration-300
      
          ${isActive ? 
            "text-gray-400 after:w-full" 
            : 
            "text-white after:w-0 hover:text-gray-400 hover:after:w-full"
          }
        `;
      
  return (
    <div>
      <header className="w-full h-auto bg-[#131218] pt-5">
        <div className="container1">
          <div className="flex justify-between">
            <div className="hidden md:flex gap-3 items-center">
              <h5 className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
                Ваш город:
              </h5>
              <h5 className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
                Самара
              </h5>
            </div>
            <div className="hidden md:flex gap-4 items-center">
              <a href="https://www.youtube.com/">
                <img src={Nav1} alt="link img" />
              </a>
              <a href="https://www.youtube.com/">
                <img src={Nav2} alt="link img" />
              </a>
              <a href="https://www.youtube.com/">
                <img src={Nav3} alt="link img" />
              </a>
              <a href="https://www.youtube.com/">
                <img src={Nav4} alt="link img" />
              </a>
              <a href="https://www.youtube.com/">
                <img src={Nav5} alt="link img" />
              </a>
              <a href="https://www.youtube.com/">
                <img src={Nav6} alt="link img" />
              </a>
            </div>
            <div className="hidden md:flex gap-1 items-center">
              <img src={Nav7} alt="link img" />
              <h5 className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
                {" "}
                8 (800) 100 26 80 ЕЖЕДНЕВНО 10:00-20:00{" "}
              </h5>
            </div>
          </div>
          <hr className="text-[#242424] mt-[11px]" />

          <div className="flex justify-between">
            <div className="hidden md:flex gap-3 items-center">
              <img src={Poisk} alt="" />
              <h5 className="font-normal text-sm text-white">ПОИСК</h5>
            </div>

            <button
              className="md:hidden text-white text-3xl"
              onClick={() => setOpen(true)}
            >
              ☰
            </button>

            <a href="/"><img src={Logo} alt="" className="w-[120px] md:w-auto mx-auto" /></a>

            <div className="hidden md:flex gap-4 items-center">
              <img src={Like} alt="" />
              <img src={Korzina} alt="" />
            </div>
          </div>

          <nav>
            <ul className="hidden md:flex justify-center gap-[30px] items-center pb-2">
                <li><NavLink to="/" className={navLinkStyle}>КАТАЛОГ</NavLink></li>
                <li><NavLink to="/uslugi" className={navLinkStyle}>УСЛУГИ</NavLink></li>
                <li><NavLink to="/onas" className={navLinkStyle}>О НАС</NavLink></li>
                <li><NavLink to="/dastavka" className={navLinkStyle}>ДОСТАВКА</NavLink></li>
                <li><NavLink to="/otzivi" className={navLinkStyle}>ОТЗЫВЫ</NavLink></li>
                <li><NavLink to="/obucheni" className={navLinkStyle}>ОБУЧЕНИЕ</NavLink></li>
                <li><NavLink to="/kontakti" className={navLinkStyle}>КОНТАКТЫ</NavLink></li>
                <li><NavLink to="/opt" className={navLinkStyle}>ОПТ</NavLink></li> 
            </ul>
          </nav>
          <div
            className={`fixed top-0 right-0 h-full w-[75%] bg-[#1b1a1f] text-white p-6 transform transition-all duration-300 z-50 ${
              open ? "translate-x-0" : "translate-x-full"
            }`}
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={() => setOpen(false)}
              className="text-white text-3xl absolute top-4 right-4"
            >
              ✕
            </button>

            <div className="mt-10">
              <a href="/"><img src={Logo} alt="Logo" className="w-32 mb-6" /></a>

              <ul className="flex flex-col gap-4 text-lg">
                  <li><NavLink to="/" className={navLinkStyle}>КАТАЛОГ</NavLink></li> 
                  <li><NavLink to="/uslugi" className={navLinkStyle}>УСЛУГИ</NavLink></li> 
                  <li><NavLink to="/onas" className={navLinkStyle}>О НАС</NavLink></li> 
                  <li><NavLink to="/dastavka" className={navLinkStyle}>ДОСТАВКА</NavLink></li> 
                  <li><NavLink to="/otzivi" className={navLinkStyle}>ОТЗЫВЫ</NavLink></li> 
                  <li><NavLink to="/obucheni" className={navLinkStyle}>ОБУЧЕНИЕ</NavLink></li> 
                  <li><NavLink to="/kontakti" className={navLinkStyle}>КОНТАКТЫ</NavLink></li> 
                  <li><NavLink to="/opt" className={navLinkStyle}>ОПТ</NavLink></li>
            </ul>

              <div className="mt-6 flex gap-4">
                <img src={Like} alt="" className="w-7" />
                <img src={Korzina} alt="" className="w-7" />
              </div>

              <div className="mt-6 flex gap-3 items-center">
                <img src={Poisk} alt="" className="w-6" />
                <h5 className="text-white/80">ПОИСК</h5>
              </div>
            </div>
          </div>
        </div>
        {open && (
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setOpen(false)}
          ></div>
        )}
      </header>
    </div>
  );
}

export default Header

// import React, { useState } from "react";
// import Nav1 from "../assets/img/nav1.svg";
// import Nav2 from "../assets/img/nav2.svg";
// import Nav3 from "../assets/img/nav3.svg";
// import Nav4 from "../assets/img/nav4.svg";
// import Nav5 from "../assets/img/nav5.svg";
// import Nav6 from "../assets/img/nav6.svg";
// import Nav7 from "../assets/img/nav7.png";
// import Poisk from "../assets/img/poisk.png";
// import Logo from "../assets/img/logo.svg";
// import Like from "../assets/img/like.png";
// import Korzina from "../assets/img/korzina.png";

// const Header = () => {
//   const [open, setOpen] = useState(false);

//   return (
//     <header className="w-full bg-[#131218] pt-5 pb-3">
//       <div className="container1">
//         {/* TOP NAV */}
//         <div className="hidden md:flex justify-between">
//           <div className="flex gap-3 items-center">
//             <h5 className="text-sm text-white/60">Ваш город:</h5>
//             <h5 className="text-sm text-white/60">Самара</h5>
//           </div>

//           <div className="flex gap-4">
//             <img src={Nav1} alt="" />
//             <img src={Nav2} alt="" />
//             <img src={Nav3} alt="" />
//             <img src={Nav4} alt="" />
//             <img src={Nav5} alt="" />
//             <img src={Nav6} alt="" />
//           </div>

//           <div className="flex gap-1 items-center">
//             <img src={Nav7} alt="" />
//             <h5 className="text-sm text-white/60">
//               8 (800) 100 26 80 10:00-20:00
//             </h5>
//           </div>
//         </div>

//         <hr className="hidden md:block mt-3 border-[#242424]" />

//         {/* MAIN HEADER */}
//         <div className="flex justify-between items-center mt-4">
//           {/* LEFT — SEARCH */}
//           <div className="hidden md:flex gap-3 items-center">
//             <img src={Poisk} alt="" />
//             <h5 className="text-sm text-white">ПОИСК</h5>
//           </div>

//           {/* BURGER MENU (MOBILE) */}
//           <button
//             className="md:hidden text-white text-3xl"
//             onClick={() => setOpen(true)}
//           >
//             ☰
//           </button>

//           {/* CENTER LOGO */}
//           <img src={Logo} alt="" className="w-[120px] md:w-auto mx-auto" />

//           {/* RIGHT ICONS */}
//           <div className="hidden md:flex gap-4">
//             <img src={Like} alt="" />
//             <img src={Korzina} alt="" />
//           </div>
//         </div>

//         {/* NAV LINKS (DESKTOP) */}
//         <nav className="hidden md:block">
//           <ul className="flex justify-center gap-[30px] mt-3">
//             {[
//               "КАТАЛОГ",
//               "УСЛУГИ",
//               "О НАС",
//               "ДОСТАВКА",
//               "ОТЗЫВЫ",
//               "ОБУЧЕНИЕ",
//               "КОНТАКТЫ",
//               "ОПТ",
//             ].map((item) => (
//               <li key={item}>
//                 <a className="text-white text-sm relative inline-block hover:text-gray-400 after:absolute after:bottom-0 after:right-0 after:h-[2px] after:w-0 after:bg-gray-400 after:transition-all after:duration-300 hover:after:left-0 hover:after:w-full">
//                   {item}
//                 </a>
//               </li>
//             ))}
//           </ul>
//         </nav>
//       </div>

      {/* MOBILE MENU */}
//       <div
//         className={`fixed top-0 right-0 h-full w-[75%] bg-[#1b1a1f] text-white p-6 transform transition-all duration-300 z-50 ${
//           open ? "translate-x-0" : "translate-x-full"
//         }`}
//       >
//         {/* CLOSE BUTTON */}
//         <button
//           onClick={() => setOpen(false)}
//           className="text-white text-3xl absolute top-4 right-4"
//         >
//           ✕
//         </button>

//         <div className="mt-10">
//           <img src={Logo} alt="Logo" className="w-32 mb-6" />

//           <ul className="flex flex-col gap-4 text-lg">
//             {[
//               "КАТАЛОГ",
//               "УСЛУГИ",
//               "О НАС",
//               "ДОСТАВКА",
//               "ОТЗЫВЫ",
//               "ОБУЧЕНИЕ",
//               "КОНТАКТЫ",
//               "ОПТ",
//             ].map((item) => (
//               <li key={item}>
//                 <a className="hover:text-gray-400">{item}</a>
//               </li>
//             ))}
//           </ul>

//           <div className="mt-6 flex gap-4">
//             <img src={Like} alt="" className="w-7" />
//             <img src={Korzina} alt="" className="w-7" />
//           </div>

//           <div className="mt-6 flex gap-3 items-center">
//             <img src={Poisk} alt="" className="w-6" />
//             <h5 className="text-white/80">ПОИСК</h5>
//           </div>
//         </div>
//       </div>

      
//       {open && (
//         <div
//           className="fixed inset-0 bg-black/50 z-40"
//           onClick={() => setOpen(false)}
//         ></div>
//       )}
//     </header>
//   );
// };

// export default Header;
