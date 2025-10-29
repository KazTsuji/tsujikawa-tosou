"use client";

import React, { useState } from 'react';

interface HeaderProps {
  smoothScroll: (id: string) => void;
}

// TODO: 実際のLINE IDとInstagram URLに置き換えてください
const LINE_ADD_FRIEND_URL = "https://lin.ee/9iIVkWI"; 
const INSTAGRAM_URL = "https://www.instagram.com/tsujikawa_paint/";

const Header = ({ smoothScroll }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleSmoothScroll = (id: string) => {
    smoothScroll(id);
    // モバイルメニューを閉じる
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white shadow-md z-50 transition-shadow duration-300">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* 会社ロゴ (左端に配置) */}
        <div className="flex items-center space-x-4">
          <a href="#hero" onClick={() => handleSmoothScroll('hero')} aria-label="ホームページへ戻る">
            <img
              src="/comLogo.jpg"
              alt="辻川塗装のロゴ"
              className="h-auto w-48 sm:w-60 md:w-72" 
            />
          </a>
        </div>


        {/* ナビゲーションメニューとSNSアイコンのコンテナ (デスクトップ用) */}
        <nav className="hidden md:flex items-center space-x-12 text-xl font-medium" aria-label="主要ナビゲーション">
          <a href="#about" onClick={() => handleSmoothScroll('about')} className="text-black hover:text-blue-500 transition-colors duration-300">会社概要</a>
          <a href="#services" onClick={() => handleSmoothScroll('services')} className="text-black hover:text-blue-500 transition-colors duration-300">サービス内容</a>
          <a href="#portfolio" onClick={() => handleSmoothScroll('portfolio')} className="text-black hover:text-blue-500 transition-colors duration-300">施工事例</a>
          
          {/* お問い合わせリンク */}
          <a href="#contact" onClick={() => handleSmoothScroll('contact')} className="text-black hover:text-blue-500 transition-colors duration-300">お問い合わせ</a>

          {/* SNSアイコンを「お問い合わせ」の右隣に配置 */}
          <div className="flex items-center space-x-3 ml-4">
            {/* LINEアイコン (PNG画像を使用) */}
            <a 
              href={LINE_ADD_FRIEND_URL}
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="LINEで友達追加"
              className="p-1 rounded-full hover:bg-gray-100 transition-colors duration-300"
            >
              <img src="/LINE_APP_iOS.png" alt="LINEアイコン" width={32} height={32} className="w-8 h-8"/>
            </a>
            
            {/* Instagramアイコン (PNG画像を使用) */}
            <a 
              href={INSTAGRAM_URL}
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Instagramアカウントへ"
              className="p-1 rounded-full hover:bg-gray-100 transition-shadow duration-300 hover:shadow-lg"
            >
              <img src="/Instagram_Glyph_Gradient.png" alt="Instagramアイコン" width={32} height={32} className="w-8 h-8"/>
            </a>
          </div>
        </nav>

        {/* モバイル用ハンバーガーメニューとSNSアイコンのコンテナ */}
        <div className="md:hidden flex items-center space-x-3">
          
          {/* モバイル用SNSアイコンをハンバーガーボタンの左に配置 (サイズは小さめに調整) */}
          <div className="flex items-center space-x-2">
            {/* LINEアイコン */}
            <a 
              href={LINE_ADD_FRIEND_URL}
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="LINEで友達追加"
              className="p-1 rounded-full hover:bg-gray-100 transition-colors duration-300"
            >
              <img src="/LINE_APP_iOS.png" alt="LINEアイコン" width={28} height={28} className="w-7 h-7"/>
            </a>
            {/* Instagramアイコン */}
            <a 
              href={INSTAGRAM_URL}
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Instagramアカウントへ"
              className="p-1 rounded-full hover:bg-gray-100 transition-shadow duration-300"
            >
              <img src="/Instagram_Glyph_Gradient.png" alt="Instagramアイコン" width={28} height={28} className="w-7 h-7"/>
            </a>
          </div>

          {/* モバイル用ハンバーガーメニューボタン */}
          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-black hover:text-blue-500 transition-colors duration-300 p-2" aria-expanded={isMenuOpen} aria-controls="mobile-menu">
            <span className="sr-only">メニューを開閉する</span>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* モバイル用メニューリスト (オーバーレイ) */}
      {isMenuOpen && (
        <div id="mobile-menu" className="md:hidden fixed inset-0 bg-white bg-opacity-95 backdrop-blur-sm flex items-center justify-center z-40">
          <nav className="flex flex-col items-center space-y-8 text-3xl font-bold text-gray-800">
            {/* モバイルメニュー内のSNSアイコンは、メインヘッダーに移動したため、ここでは削除 (大きなサイズで表示したい場合は残します) */}
            
            <a href="#about" onClick={() => handleSmoothScroll('about')} className="hover:text-blue-500 transition-colors">会社概要</a>
            <a href="#services" onClick={() => handleSmoothScroll('services')} className="hover:text-blue-500 transition-colors">サービス内容</a>
            <a href="#portfolio" onClick={() => handleSmoothScroll('portfolio')} className="hover:text-blue-500 transition-colors">施工事例</a>
            <a href="#contact" onClick={() => handleSmoothScroll('contact')} className="hover:text-blue-500 transition-colors">お問い合わせ</a>
            
            {/* モバイルメニュー内のフッター的なSNSアイコン (元のサイズ40pxに戻したい場合はこちらを使用) */}
            <div className="flex space-x-8 mt-8 pt-4 border-t border-gray-200 w-full justify-center">
               <a 
                href={LINE_ADD_FRIEND_URL}
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="LINEで友達追加"
                className="hover:text-green-600 transition-colors"
              >
                <img src="/LINE_APP_iOS.png" alt="LINEアイコン" width={40} height={40} className="w-10 h-10"/>
              </a>
              <a 
                href={INSTAGRAM_URL}
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label="Instagramアカウントへ"
                className="transition-shadow duration-300"
              >
                <img src="/Instagram_Glyph_Gradient.png" alt="Instagramアイコン" width={40} height={40} className="w-10 h-10"/>
              </a>
            </div>

            <button onClick={() => setIsMenuOpen(false)} className="mt-8 text-xl text-gray-500 hover:text-blue-500 transition-colors">閉じる</button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
