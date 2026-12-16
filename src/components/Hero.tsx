// Hero.tsx
import React from 'react';
import Image from 'next/image';

interface HeroProps {
  smoothScroll: (id: string) => void;
}

const Hero = ({ smoothScroll }: HeroProps) => {
  return (
    <section id="hero" className="relative h-[50vh] sm:h-screen flex items-center justify-center text-center text-white overflow-hidden py-12" aria-label="外壁塗装・屋根塗装のヒーローセクション">
      {/* 背景画像とオーバーレイ */}
      <Image
        src="/header.png"
        alt="大阪府泉大津市で塗装された美しい外壁"
        layout="fill"
        // objectFit="cover" // この行を削除
        quality={100}
        priority
        className="object-cover" // Tailwind CSSのクラスでobject-fitを指定
        style={{ transform: 'scale(1.2)' }} // この行を追加
      />
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* コンテンツ */}
      <div className="relative z-10 pt-16 sm:pt-20 max-w-5xl mx-auto px-5">
       <h1 className="text-3xl md:text-9xl font-extrabold leading-tight mb-10  drop-shadow-lg
               bg-gradient-to-r from-yellow-400 to-red-400 text-transparent bg-clip-text">
          屋根・外壁塗装専門店
        </h1>
        <p className="text-xl md:text-2xl mb-6 drop-shadow-lg">
          長年の経験と確かな技術、そして地域に根ざしたサービスで、あなたの大切な建物を美しく保護します
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-2 sm:space-x-2">
          <a href="#contact" onClick={() => smoothScroll('contact')} className="w-full sm:w-auto bg-blue-600 text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-blue-800 transition-colors duration-300 transform hover:scale-105">
            無料見積もり依頼
          </a>
          <a href="#services" onClick={() => smoothScroll('services')} className="w-full sm:w-auto bg-transparent border-2 border-white text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-blue-800 hover:bg-opacity-20 transition-colors duration-300 transform hover:scale-105">
            サービス内容を見る
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;