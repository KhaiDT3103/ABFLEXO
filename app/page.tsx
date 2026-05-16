import Header from "../app/components/header/header";
import About from "./components/about/about";
import Hero from "./components/hero/hero";
import Projects from "./components/projects/projects";
import Services from "./components/services/services";
export default function HomePage() {

  return (
    <main className="min-h-screen bg-white text-gray-800">
      {/* HEADER */}
       {<Header /> }
      
      {/* HERO */}
      {<Hero/>}

      {/* ABOUT */}
      {<About/>}

      {/* SERVICES */}
      {<Services/>}

      {/* PROJECTS */}
      {<Projects/>}

      {/* CONTACT */}
      <section
        id="contact"
        className="bg-gradient-to-r from-red-700 to-red-500 py-24 text-white"
      >
        <div className="mx-auto max-w-4xl px-6 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[3px] text-red-100">
            Liên hệ
          </p>

          <h3 className="mb-6 text-5xl font-black leading-tight">
            Hợp tác cùng An Bình Flexo ngay hôm nay
          </h3>

          <p className="mb-10 text-lg text-red-100">
            Chúng tôi luôn sẵn sàng tư vấn giải pháp in flexo phù hợp cho doanh
            nghiệp của bạn.
          </p>

          <div className="grid gap-6 rounded-3xl bg-white p-8 text-left text-gray-800 shadow-2xl md:grid-cols-2">
            <input
              type="text"
              placeholder="Họ và tên"
              className="rounded-2xl border p-4 outline-none focus:border-red-500"
            />

            <input
              type="text"
              placeholder="Số điện thoại"
              className="rounded-2xl border p-4 outline-none focus:border-red-500"
            />

            <input
              type="email"
              placeholder="Email"
              className="rounded-2xl border p-4 outline-none focus:border-red-500 md:col-span-2"
            />

            <textarea
              placeholder="Nội dung liên hệ"
              rows={5}
              className="rounded-2xl border p-4 outline-none focus:border-red-500 md:col-span-2"
            />

            <button className="rounded-2xl bg-red-600 px-6 py-4 font-bold text-white transition hover:bg-red-700 md:col-span-2">
              Gửi liên hệ
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-10 text-gray-400">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center md:flex-row md:text-left">
          <div>
            <h4 className="text-2xl font-black text-white">
              AN BÌNH FLEXO
            </h4>
            <p className="mt-2 text-sm">
              Thiết kế bình bản & sản xuất polymer flexo
            </p>
          </div>

          <div>
            <p>Email: contact@anbinhflexo.com</p>
            <p>Hotline: 0900 000 000</p>
          </div>
        </div>
      </footer>
    </main>
  );
}
