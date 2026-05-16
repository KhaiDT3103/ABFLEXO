import React from 'react'

type Props = {}

export default function About({}: Props) {
  return (
    <div>
         <section className="py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-2">
          <div>
            <img
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop"
              alt="About"
              className="rounded-3xl shadow-xl"
            />
          </div>

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#0259A6]">
              Giới thiệu
            </p>

            <h3 className="mb-6 text-4xl font-black leading-tight">
              Đối tác đáng tin cậy trong ngành in flexo
            </h3>

            <p className="mb-6 text-lg leading-8 text-gray-600">
              An Bình Flexo chuyên cung cấp dịch vụ thiết kế bình bản, sản
              xuất polymer và giải pháp in flexo cho doanh nghiệp sản xuất bao
              bì carton. Chúng tôi luôn chú trọng chất lượng, độ chính xác và
              tiến độ sản xuất.
            </p>

            <div className="grid grid-cols-2 gap-6">
              <div className="rounded-2xl border p-6 shadow-sm">
                <h4 className="text-4xl font-black text-[#0259A6]">10+</h4>
                <p className="mt-2 text-gray-600">Năm kinh nghiệm</p>
              </div>

              <div className="rounded-2xl border p-6 shadow-sm">
                <h4 className="text-4xl font-black text-[#0259A6]">500+</h4>
                <p className="mt-2 text-gray-600">Khách hàng tin tưởng</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}