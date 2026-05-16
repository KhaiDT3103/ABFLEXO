import React from 'react'
 const projects = [
    {
      title: "In thùng carton thực phẩm",
      image:
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Bao bì công nghiệp",
      image:
        "https://images.unsplash.com/photo-1581092921461-eab62e97a780?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Hộp carton xuất khẩu",
      image:
        "https://images.unsplash.com/photo-1586880244406-556ebe35f282?q=80&w=1200&auto=format&fit=crop",
    },
  ];
type Props = {}

export default function Projects({}: Props) {
  return (
    <div>
        <section id="projects" className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-16 text-center">
            <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-[#0259A6]">
              Dự án
            </p>

            <h3 className="text-4xl font-black">
              Một số dự án tiêu biểu
            </h3>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl bg-white shadow-lg"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-72 w-full object-cover transition hover:scale-105"
                />

                <div className="p-6">
                  <h4 className="text-2xl font-bold">{project.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}