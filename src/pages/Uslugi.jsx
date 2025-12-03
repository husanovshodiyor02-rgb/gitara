import React from 'react'
import Tovar from "../assets/img/tovar.png";
import St from "../assets/img/st.png";
import St2 from "../assets/img/st2.png";
import Uimg from "../assets/img/uimg.png";
import Uimg2 from "../assets/img/uimg2.png";

const Uslugi = () => {
  return (
    <div className="px-10 py-10 bg-[#131218]">
      <section className="container1">
        <div className="flex items-center gap-14 my-8 overflow-x-auto">
          <div className='flex items-center gap-5'>
            <h2 className="font-normal text-2xl leading-[146%] text-white">
             Каталог
            </h2>
            <h2 className="font-normal text-2xl leading-[146%] text-[#ea8305]">
             Фильтры
            </h2>
          </div>
          
          <div className="flex items-center gap-14">
            <p className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
              155 товаров
            </p>
            <div className="flex items-center gap-2">
              <p className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
                В наличии
              </p>
              <div className="border w-6 h-6 rounded-[5px] border-solid border-[#a1a0a3]"></div>
            </div>
            <div className="flex items-center gap-2">
              <p className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
                Сортировка{" "}
              </p>
              <div className="w-[182px] h-6 rounded-[5px] bg-[rgba(196,196,196,0.3)] font-normal text-center pt-[3px] text-sm text-[rgba(255,255,255,0.6)]">
                По умолчанию ...
              </div>
            </div>
            <div className="flex items-center gap-2">
              <p className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
                Показывать по{" "}
              </p>
              <div className="w-[62px] h-6 rounded-[5px] bg-[rgba(196,196,196,0.3)] font-normal text-sm text-center pt-[3px] text-[rgba(255,255,255,0.6)]">
                15
              </div>
            </div>
            <img src={Uimg} alt="" />
          </div>
        </div>
        <div className="flex flex-col lg:flex-row justify-between">
          <div>
            {/* <div className="flex items-center gap-5">
              <h2 className="font-normal text-2xl leading-[146%] text-white">
                Каталог
              </h2>
              <h2 className="font-normal text-2xl leading-[146%] text-[#ea8305]">
                Фильтры
              </h2>
              <div className="flex items-center justify-between mb-10">
                <p className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
                  155 товаров
                </p>
                <div className="flex items-center gap-2">
                  <p className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
                    В наличии
                  </p>
                  <div className="border w-6 h-6 rounded-[5px] border-solid border-[#a1a0a3]"></div>
                </div>
                <div className="flex items-center gap-2">
                  <p className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
                    Сортировка{" "}
                  </p>
                  <div className="w-[182px] h-6 rounded-[5px] bg-[rgba(196,196,196,0.3)] font-normal text-center pt-[3px] text-sm text-[rgba(255,255,255,0.6)]">
                    По умолчанию ...
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <p className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
                    Показывать по{" "}
                  </p>
                  <div className="w-[62px] h-6 rounded-[5px] bg-[rgba(196,196,196,0.3)] font-normal text-sm text-center pt-[3px] text-[rgba(255,255,255,0.6)]">
                    15
                  </div>
                </div>
                <img src={Uimg} alt="" />
              </div>
            </div> */}
            <select className="font-normal text-sm text-white hover:text-[#ea8305]">
              <option value="ГИТАРЫ">ГИТАРЫ</option>
              <option value="ГИТАРЫddddddddddd">ГИТАРЫdddddddddd</option>
            </select>
            <br />
            <select className="font-normal text-sm text-white hover:text-[#ea8305]">
              <option value="УКУЛЕЛЕ">УКУЛЕЛЕ</option>
              <option value="УКУЛЕЛЕddddddddd">УКУЛЕЛЕdddddddd</option>
            </select>
            <br />
            <p className="font-normal text-sm text-white hover:text-[#ea8305]">
              Тенор
            </p>
            <p className="font-normal text-sm text-white hover:text-[#ea8305] py-1">
              Сопрано
            </p>
            <p className="font-normal text-sm text-white hover:text-[#ea8305] pb-5">
              Концерт
            </p>
            <select className="font-normal text-sm text-white hover:text-[#ea8305]">
              <option value="АКСЕСУАРЫ">АКСЕСУАРЫ</option>
              <option value="АКСЕСУАРЫdddddddd">АКСЕСУАРЫddddddd</option>
            </select>
            <br />
            <select className="font-normal text-sm text-white hover:text-[#ea8305]">
              <option value="СТРУНЫ">СТРУНЫ</option>
              <option value="СТРУНЫddddddddddd">СТРУНЫdddddddddd</option>
            </select>
          </div>
          <div>
            {/* <div className="flex items-center justify-between mb-10">
              <p className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
                155 товаров
              </p>
              <div className="flex items-center gap-2">
                <p className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
                  В наличии
                </p>
                <div className="border w-6 h-6 rounded-[5px] border-solid border-[#a1a0a3]"></div>
              </div>
              <div className="flex items-center gap-2">
                <p className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
                  Сортировка{" "}
                </p>
                <div className="w-[182px] h-6 rounded-[5px] bg-[rgba(196,196,196,0.3)] font-normal text-center pt-[3px] text-sm text-[rgba(255,255,255,0.6)]">
                  По умолчанию ...
                </div>
              </div>
              <div className="flex items-center gap-2">
                <p className="font-normal text-sm text-[rgba(255,255,255,0.6)]">
                  Показывать по{" "}
                </p>
                <div className="w-[62px] h-6 rounded-[5px] bg-[rgba(196,196,196,0.3)] font-normal text-sm text-center pt-[3px] text-[rgba(255,255,255,0.6)]">
                  15
                </div>
              </div>
              <img src={Uimg} alt="" />
            </div> */}
            <div className="relative">
              <div className="flex justify-center gap-4 overflow-x-auto no-scrollbar">
                <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
                  <img
                    src={Tovar}
                    alt=""
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg text-white font-semibold">
                      Укулеле
                    </h3>
                    <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="line-through text-gray-500 text-sm">
                        27 690 ₽
                      </span>
                      <span className="text-orange-400 font-bold">
                        24 890 ₽
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex text-yellow-400">★★★★★</div>
                      <span className="text-sm text-gray-400">7 отзывов</span>
                    </div>
                  </div>
                </div>

                <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
                  <img
                    src={Tovar}
                    alt=""
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg text-white font-semibold">
                      Укулеле
                    </h3>
                    <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="line-through text-gray-500 text-sm">
                        27 690 ₽
                      </span>
                      <span className="text-orange-400 font-bold">
                        24 890 ₽
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex text-yellow-400">★★★★★</div>
                      <span className="text-sm text-gray-400">7 отзывов</span>
                    </div>
                  </div>
                </div>

                <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
                  <img
                    src={Tovar}
                    alt=""
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg text-white font-semibold">
                      Укулеле
                    </h3>
                    <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="line-through text-gray-500 text-sm">
                        27 690 ₽
                      </span>
                      <span className="text-orange-400 font-bold">
                        24 890 ₽
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex text-yellow-400">★★★★★</div>
                      <span className="text-sm text-gray-400">7 отзывов</span>
                    </div>
                  </div>
                </div>

                <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
                  <img
                    src={Tovar}
                    alt=""
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg text-white font-semibold">
                      Укулеле
                    </h3>
                    <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="line-through text-gray-500 text-sm">
                        27 690 ₽
                      </span>
                      <span className="text-orange-400 font-bold">
                        24 890 ₽
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex text-yellow-400">★★★★★</div>
                      <span className="text-sm text-gray-400">7 отзывов</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-center gap-4 overflow-x-auto no-scrollbar">
                <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
                  <img
                    src={Tovar}
                    alt=""
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg text-white font-semibold">
                      Укулеле
                    </h3>
                    <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="line-through text-gray-500 text-sm">
                        27 690 ₽
                      </span>
                      <span className="text-orange-400 font-bold">
                        24 890 ₽
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex text-yellow-400">★★★★★</div>
                      <span className="text-sm text-gray-400">7 отзывов</span>
                    </div>
                  </div>
                </div>

                <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
                  <img
                    src={Tovar}
                    alt=""
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg text-white font-semibold">
                      Укулеле
                    </h3>
                    <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="line-through text-gray-500 text-sm">
                        27 690 ₽
                      </span>
                      <span className="text-orange-400 font-bold">
                        24 890 ₽
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex text-yellow-400">★★★★★</div>
                      <span className="text-sm text-gray-400">7 отзывов</span>
                    </div>
                  </div>
                </div>

                <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
                  <img
                    src={Tovar}
                    alt=""
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg text-white font-semibold">
                      Укулеле
                    </h3>
                    <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="line-through text-gray-500 text-sm">
                        27 690 ₽
                      </span>
                      <span className="text-orange-400 font-bold">
                        24 890 ₽
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex text-yellow-400">★★★★★</div>
                      <span className="text-sm text-gray-400">7 отзывов</span>
                    </div>
                  </div>
                </div>

                <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
                  <img
                    src={Tovar}
                    alt=""
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg text-white font-semibold">
                      Укулеле
                    </h3>
                    <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="line-through text-gray-500 text-sm">
                        27 690 ₽
                      </span>
                      <span className="text-orange-400 font-bold">
                        24 890 ₽
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex text-yellow-400">★★★★★</div>
                      <span className="text-sm text-gray-400">7 отзывов</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-center gap-4 overflow-x-auto no-scrollbar">
                <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
                  <img
                    src={Tovar}
                    alt=""
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg text-white font-semibold">
                      Укулеле
                    </h3>
                    <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="line-through text-gray-500 text-sm">
                        27 690 ₽
                      </span>
                      <span className="text-orange-400 font-bold">
                        24 890 ₽
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex text-yellow-400">★★★★★</div>
                      <span className="text-sm text-gray-400">7 отзывов</span>
                    </div>
                  </div>
                </div>

                <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
                  <img
                    src={Tovar}
                    alt=""
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg text-white font-semibold">
                      Укулеле
                    </h3>
                    <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="line-through text-gray-500 text-sm">
                        27 690 ₽
                      </span>
                      <span className="text-orange-400 font-bold">
                        24 890 ₽
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex text-yellow-400">★★★★★</div>
                      <span className="text-sm text-gray-400">7 отзывов</span>
                    </div>
                  </div>
                </div>

                <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
                  <img
                    src={Tovar}
                    alt=""
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg text-white font-semibold">
                      Укулеле
                    </h3>
                    <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="line-through text-gray-500 text-sm">
                        27 690 ₽
                      </span>
                      <span className="text-orange-400 font-bold">
                        24 890 ₽
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex text-yellow-400">★★★★★</div>
                      <span className="text-sm text-gray-400">7 отзывов</span>
                    </div>
                  </div>
                </div>

                <div className="min-w-[250px] bg-[#1c1c1c] rounded-xl overflow-hidden shadow-md">
                  <img
                    src={Tovar}
                    alt=""
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg text-white font-semibold">
                      Укулеле
                    </h3>
                    <p className="text-sm text-gray-300">Enya EUC-MAD</p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="line-through text-gray-500 text-sm">
                        27 690 ₽
                      </span>
                      <span className="text-orange-400 font-bold">
                        24 890 ₽
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex text-yellow-400">★★★★★</div>
                      <span className="text-sm text-gray-400">7 отзывов</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <p className="font-normal text-lg leading-[194%] text-center text-white">
                Первая
              </p>
              <img src={St} alt="" />
              <div className="w-[29px] h-auto rounded-[5px] my-10 border-2 border-solid border-[rgba(234,131,5,0.69)] font-normal text-lg leading-[194%] text-center text-white">
                1
              </div>
              <p className="font-normal text-lg leading-[194%] text-center text-white">
                2
              </p>
              <p className="font-normal text-lg leading-[194%] text-center text-white">
                3
              </p>
              <p className="font-normal text-lg leading-[194%] text-center text-white">
                4
              </p>
              <p className="font-normal text-lg leading-[194%] text-center text-white">
                5
              </p>
              <p className="font-normal text-lg leading-[194%] text-center text-white">
                6
              </p>
              <img src={St2} alt="" />
              <p className="font-normal text-lg leading-[194%] text-center text-white">
                Последняя
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Uslugi