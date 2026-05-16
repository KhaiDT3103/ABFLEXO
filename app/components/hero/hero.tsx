import React from 'react'

type Props = {}

export default function Hero({}: Props) {
  return (
    <div>
         <section className="relative overflow-hidden bg-gradient-to-r from-[#0259A6] to-[#88abc9] py-24 text-white">
    <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2">
      <div>
        <p className="mb-4 text-sm font-semibold uppercase tracking-[4px] text-[#EAB126]">
          An Bình Flexo
        </p>

        <h2 className="mb-6 text-5xl font-black leading-tight lg:text-6xl">
          Chuyên Thiết Kế Bình Bản & Sản Xuất Polymer Flexo
        </h2>

        <p className="mb-8 max-w-xl text-lg text-blue-100">
          Cung cấp giải pháp in flexo chuyên nghiệp cho ngành bao bì,
          carton và sản phẩm công nghiệp với chất lượng cao.
        </p>

        <div className="flex flex-wrap gap-4">
          <button className="rounded-2xl bg-yellow-400 px-6 py-3 font-semibold text-blue-900 shadow-lg transition hover:scale-105 hover:bg-yellow-300">
            Xem dịch vụ
          </button>

          <button className="rounded-2xl border border-yellow-300 px-6 py-3 font-semibold text-[#EAB126] transition hover:bg-yellow-400 hover:text-blue-900">
            Liên hệ ngay
          </button>
        </div>
      </div>

      <div>
        <img
          src="https://images.unsplash.com/photo-1562564055-71e051d33c19?q=80&w=1400&auto=format&fit=crop"
          alt="Flexo Printing"
          className="rounded-3xl shadow-2xl"
        />
      </div>
    </div>
  </section>
    </div>
  )
}