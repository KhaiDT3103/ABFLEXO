import React from 'react'
  const services = [
    {
      title: "Thiết kế bình bản",
      desc: "Thiết kế bình bản flexo chính xác, tối ưu chất lượng in và tiết kiệm chi phí sản xuất.",
    },
    {
      title: "Sản xuất polymer",
      desc: "Gia công polymer flexo chất lượng cao cho ngành in carton và bao bì.",
    },
    {
      title: "In flexo carton",
      desc: "Đáp ứng đa dạng nhu cầu in thùng carton với màu sắc sắc nét và bền màu.",
    },
  ];
type Props = {}

export default function Services({}: Props) {
  return (
    <div>
        <section id="services" className="bg-gray-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#0259A6]">
              Dịch vụ
            </p>

            <h3 className="text-4xl font-black">
              Giải pháp in flexo chuyên nghiệp
            </h3>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => (
              <div
                key={index}
                className="rounded-3xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0259A6] text-2xl font-black text-[#FFFFFF]">
                  0{index + 1}
                </div>

                <h4 className="mb-4 text-2xl font-bold">
                  {service.title}
                </h4>

                <p className="leading-7 text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}