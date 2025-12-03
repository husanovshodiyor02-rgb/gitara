import React from 'react'
import Ftl from "../assets/img/ftl.png";
import Nav1 from "../assets/img/nav1.svg";
import Nav2 from "../assets/img/nav2.svg";
import Nav3 from "../assets/img/nav3.svg";
import Nav4 from "../assets/img/nav4.svg";
import Nav5 from "../assets/img/nav5.svg";
import Nav6 from "../assets/img/nav6.svg";
import Ftm from '../assets/img/ftm.png'
import Ftg from "../assets/img/ftg.png";

const Footer = () => {
  return (
    <div className="pt-10 bg-[#131218]">
      <footer className="container1">
        <div className="flex flex-col md:flex-row justify-between mb-10">
          <div>
            <img src={Ftl} alt="logo" />
            <p className="font-normal text-lg text-[#c4c4c4]">
              Мы работаем по всей России, <br />
              поэтому можем сделать онлайн-показ <br />
              инструмента и доставить его до вашей двери
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-10">
            <div>
              <h2 className="font-normal text-2xl text-white">КАТАЛОГ</h2>
              <h4 className="font-normal text-lg text-[#c4c4c4]">
                Гитары <br />
                Укулеле <br />
                Аксесуары <br />
                Струны
              </h4>
            </div>
            <div>
              <h2 className="font-normal text-2xl text-white">СЕРВИС</h2>
              <h4 className="font-normal text-lg text-[#c4c4c4]">
                Оплата <br />
                Гарантия <br />
                Доставка
              </h4>
            </div>
            <div>
              <h2 className="font-normal text-2xl text-white">УСЛУГИ</h2>
              <h4 className="font-normal text-lg text-[#c4c4c4]">
                Ремонт <br />
                Онлайн подбор <br />
                Обучение <br />
                Комиссионка
              </h4>
            </div>
          </div>
        </div>

        <div className="flex justify-between">
          <div>
            <p className="font-normal text-lg text-[#c4c4c4]">
              Остались вопросы?
            </p>
            <h3 className="font-normal text-2xl text-white">
              8 (800) 100-26-80
            </h3>
            <p className="font-normal text-lg text-[#c4c4c4] mt-2">
              ЕЖЕДНЕВНО 10:00 - 20:00 <br />
              info@guitarlavka.ru
            </p>

            <div className="flex gap-[11px] mt-4">
              <a href="https://www.youtube.com/">
                <img src={Nav1} alt="" />
              </a>
              <a href="https://www.youtube.com/">
                <img src={Nav2} alt="" />
              </a>
              <a href="https://www.youtube.com/">
                <img src={Nav3} alt="" />
              </a>
              <a href="https://www.youtube.com/">
                <img src={Nav4} alt="" />
              </a>
              <a href="https://www.youtube.com/">
                <img src={Nav5} alt="" />
              </a>
              <a href="https://www.youtube.com/">
                <img src={Nav6} alt="" />
              </a>
            </div>

            <p className="font-normal text-lg text-[#c4c4c4] mt-4">
              СПОСОБЫ ОПЛАТЫ
            </p>
            <img src={Ftm} alt="" />

            <p className="font-normal text-lg text-[#c4c4c4] pt-24">
              © 2021 GuitarLavka - музыкальный магазин <br /> Политика
              конфиденциальности
            </p>
          </div>

          <div>
            <img src={Ftg} alt="" className="hidden sm:block" />
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Footer
