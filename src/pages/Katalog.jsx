import React from 'react'
import Gt1 from "../assets/img/gt1.png";
import Gt2 from '../assets/img/gt2.png'
import Gt3 from '../assets/img/gt3.png'
import Gt4 from "../assets/img/gt4.png";
import L1 from "../assets/img/l1.png";
import L2 from "../assets/img/l2.png";
import L3 from "../assets/img/l3.png";
import L4 from "../assets/img/l4.png";
import L5 from "../assets/img/l5.png";
import L6 from "../assets/img/l6.png";
import L7 from "../assets/img/l7.png";
import L8 from "../assets/img/l8.png";
import L9 from "../assets/img/l9.png";
import L10 from "../assets/img/l10.png";
import Img from "../assets/img/img.png";
import Tovar from "../assets/img/tovar.png";
import Us1 from "../assets/img/us1.png";
import Us2 from "../assets/img/us2.png";
import Us3 from "../assets/img/us3.png";
import Gui from "../assets/img/gui.png";
import Tg from "../assets/img/tg.png";

const Katalog = () => {
  return (
    <div className="container mx-auto bg-[#131218]">
      <section className="relative">
        <div
          className="h-100 bg-cover bg-center py-20 px-18 md:mb-150"
          style={{ backgroundImage: `url(${Img})` }}
        >
          <div className="flex items-center justify-between">
            <div></div>
            <div className="pl-17">
              <h2 className="font-normal text-3xl leading-[194%] text-[#8f8f8f]">
                Takamine
              </h2>
              <p className="font-normal text-lg leading-[194%] text-[#8f8f8f]">
                гитара
              </p>
              <p className="font-normal text-lg leading-[194%] text-[#8f8f8f]">
                винтажная 12-струнная <br /> GJ72CE-12BSB
              </p>
              <button className="w-[168px] h-9 rounded-[5px] bg-[rgba(216,119,0,0.74)] font-normal text-sm text-center text-white">
                подробнее
              </button>
            </div>
            <div></div>
          </div>
        </div>

        <div className="hidden md:grid lg:grid-cols-2 sm:grid-cols-1 xs:grid-cols-1 gap-10 pl-[12.5%] absolute top-[500px]">
          <img
            className="transition-transform duration-300 hover:scale-105"
            src={Gt1}
            alt=""
          />
          <img
            className="transition-transform duration-300 hover:scale-105"
            src={Gt2}
            alt=""
          />
          <img
            className="transition-transform duration-300 hover:scale-105"
            src={Gt3}
            alt=""
          />
          <img
            className="transition-transform duration-300 hover:scale-105"
            src={Gt4}
            alt=""
          />
        </div>

        <div className="w-full h-auto md:pt-22 pb-10 bg-[#cc7408]">
          <div className="grid lg:grid-cols-5 md:grid-cols-4 sm:grid-cols-3 xs:grid-cols-2 gap-4 items-center pl-[6%] pt-[200px]">
            <img
              className="transition-transform duration-300 hover:scale-110"
              src={L1}
              alt=""
            />
            <img
              className="transition-transform duration-300 hover:scale-110"
              src={L2}
              alt=""
            />
            <img
              className="transition-transform duration-300 hover:scale-110"
              src={L3}
              alt=""
            />
            <img
              className="transition-transform duration-300 hover:scale-110"
              src={L4}
              alt=""
            />
            <img
              className="transition-transform duration-300 hover:scale-110"
              src={L5}
              alt=""
            />
            <img
              className="transition-transform duration-300 hover:scale-110"
              src={L6}
              alt=""
            />
            <img
              className="transition-transform duration-300 hover:scale-110"
              src={L7}
              alt=""
            />
            <img
              className="transition-transform duration-300 hover:scale-110"
              src={L8}
              alt=""
            />
            <img
              className="transition-transform duration-300 hover:scale-110"
              src={L9}
              alt=""
            />
            <img
              className="transition-transform duration-300 hover:scale-110"
              src={L10}
              alt=""
            />
          </div>
        </div>
      </section>
      <section className="container mx-auto px-[60px] py-10 bg-[#131218]">
        <h2 className="font-family font-normal text-4xl leading-[97%] text-center text-white mb-[30px]">
          Популярные товары
        </h2>
        <div className="relative">
          <div className="flex justify-center gap-4 overflow-x-auto no-scrollbar">
            <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
              <img src={Tovar} alt="" className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="text-lg text-white font-semibold">Укулеле</h3>
                <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="line-through text-gray-500 text-sm">
                    27 690 ₽
                  </span>
                  <span className="text-orange-400 font-bold">24 890 ₽</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-yellow-400">★★★★★</div>
                  <span className="text-sm text-gray-400">7 отзывов</span>
                </div>
              </div>
            </div>

            <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
              <img src={Tovar} alt="" className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="text-lg text-white font-semibold">Укулеле</h3>
                <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="line-through text-gray-500 text-sm">
                    27 690 ₽
                  </span>
                  <span className="text-orange-400 font-bold">24 890 ₽</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-yellow-400">★★★★★</div>
                  <span className="text-sm text-gray-400">7 отзывов</span>
                </div>
              </div>
            </div>

            <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
              <img src={Tovar} alt="" className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="text-lg text-white font-semibold">Укулеле</h3>
                <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="line-through text-gray-500 text-sm">
                    27 690 ₽
                  </span>
                  <span className="text-orange-400 font-bold">24 890 ₽</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-yellow-400">★★★★★</div>
                  <span className="text-sm text-gray-400">7 отзывов</span>
                </div>
              </div>
            </div>

            <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
              <img src={Tovar} alt="" className="w-full h-64 object-cover" />
              <div className="p-4">
                <h3 className="text-lg text-white font-semibold">Укулеле</h3>
                <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                <div className="flex items-center justify-between mt-2">
                  <span className="line-through text-gray-500 text-sm">
                    27 690 ₽
                  </span>
                  <span className="text-orange-400 font-bold">24 890 ₽</span>
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex text-yellow-400">★★★★★</div>
                  <span className="text-sm text-gray-400">7 отзывов</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="container1">
        <div className="">
          <h2 className="font-normal text-4xl leading-[97%] text-center text-white mb-[30px]">
            Услуги
          </h2>
          <div className="grid lg:grid-cols-3 md:grid-cols-2 xs:grid-cols-1 gap-3">
            <img src={Us1} alt="" />

            <img src={Us2} alt="" />

            <img src={Us3} alt="" />
          </div>
        </div>

        <button className="fixed bottom-6 right-6 w-12 h-12 flex items-center justify-center rounded-full bg-orange-500 hover:bg-orange-600 transition">
          <svg
            width="20"
            height="32"
            viewBox="0 0 30 42"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16.4142 0.585785C15.6332 -0.195263 14.3668 -0.195263 13.5858 0.585785L0.857864 13.3137C0.0768156 14.0948 0.0768156 15.3611 0.857864 16.1421C1.63891 16.9232 2.90524 16.9232 3.68629 16.1421L15 4.82843L26.3137 16.1421C27.0948 16.9232 28.3611 16.9232 29.1421 16.1421C29.9232 15.3611 29.9232 14.0948 29.1421 13.3137L16.4142 0.585785ZM17 42L17 2H13L13 42H17Z"
              fill="white"
              fillOpacity="0.6"
            />
          </svg>
        </button>
      </section>
      <section className="container mx-auto bg-[#131218] relative py-12 px-4">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl p-6 md:p-12 flex flex-col md:flex-row items-center gap-6">
          <img src={Gui} alt="" className="w-[600px] h-[150px] md:w-56 rounded-lg object-cover"/>
          
          <div className="flex-1 text-center md:text-left">
            <h4>ВСТУПАЙ В КЛУБ</h4>
            <h3 className="text-2xl font-bold text-orange-400">GUITAR LAVKA</h3>
            <p className="text-sm text-gray-600 mt-2">Полезные письма об инструментах и мероприятиях</p>
            
            <form className="mt-4 flex w-full max-w-md mx-auto md:mx-0">
              <input type="email" placeholder="Ваш email..." className="flex-1 px-4 py-2 rounded-l-lg bg-white text-black focus:outline-none"/>
              <button type="submit" className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-r-lg"><img src={Tg} alt=""/></button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Katalog