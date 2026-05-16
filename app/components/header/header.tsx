import React from 'react'

type Props = {}

export default function Header({}: Props) {
  return (
    <div>
        <header className="sticky top-0 z-50 border-b bg-white/90 backdrop-blur">
    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
      <div className="flex items-center gap-4">
        <img
          src="/ablogo.jpg"
          alt="Logo"
          className="h-12 w-12 cursor-pointer"
        />

        <div>
          <h1 className="cursor-pointer text-2xl font-black tracking-wide text-[#0259A6]">
            AN BÌNH FLEXO
          </h1>

          <p className="cursor-pointer text-xs text-gray-500">
            Thiết kế bình bản & sản xuất polymer
          </p>
        </div>
      </div> 

      <nav className="hidden gap-8 md:flex">
        <a href="#" className="font-medium hover:text-[#EAB126]">
          Trang chủ
        </a>

        <a href="#services" className="font-medium hover:text-[#EAB126]">
          Dịch vụ
        </a>

        <a href="#projects" className="font-medium hover:text-[#EAB126]">
          Dự án
        </a>

        <a href="#contact" className="font-medium hover:text-[#EAB126]">
          Liên hệ
        </a>
      </nav>
    </div>
  </header>
    </div>
  )
}