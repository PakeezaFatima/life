// src/app/page.tsx
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">
      {/* NAV */}
      <nav className="w-full bg-white/80 backdrop-blur-sm shadow-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-xl font-extrabold text-emerald-700">Village Life</h1>
          <div className="flex gap-4">
            <Link href="/" className="text-sm font-medium hover:underline">Home</Link>
            <Link href="#about" className="text-sm font-medium hover:underline">About</Link>
            <Link href="#contact" className="text-sm font-medium hover:underline">Contact</Link>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="w-full bg-gradient-to-b from-emerald-50 to-white">
        <div className="max-w-5xl mx-auto px-6 py-10">
          <div className="relative w-full h-72 md:h-96 rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/village-banner.jpg"   // public/village-banner.jpg put karo
              alt="Peaceful village life with fields and trees"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
              <div className="text-center px-4">
                <h2 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-md">
                  Discover Village Life
                </h2>
                <p className="mt-3 text-sm md:text-lg text-white/90 max-w-2xl mx-auto">
                  Calm mornings, green fields, and warm community — a simple life full of peace.
                </p>

                <a
                  href="#explore"
                  className="inline-block mt-6 px-6 py-3 bg-emerald-600 text-white rounded-full shadow-md hover:bg-emerald-700 transition"
                >
                  Explore More
                </a>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* CONTENT */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-bold text-emerald-800">Why Village Life Feels So Good</h3>
            <p className="mt-4 text-gray-700">
              Fresh air, open fields, friendly neighbours and slow mornings — village life reconnects you to nature.
              Walks at sunrise, local markets, and simple homemade food make each day meaningful.
            </p>

            <ul className="mt-6 space-y-3">
              <li className="flex items-start gap-3">
                <span className="inline-block w-3 h-3 bg-emerald-600 rounded-full mt-2" />
                <span className="text-gray-700">Peaceful surroundings & low noise</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-3 h-3 bg-emerald-600 rounded-full mt-2" />
                <span className="text-gray-700">Fresh local produce & seasonal food</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="inline-block w-3 h-3 bg-emerald-600 rounded-full mt-2" />
                <span className="text-gray-700">Strong community ties & festivals</span>
              </li>
            </ul>
          </div>

          <div className="rounded-lg overflow-hidden shadow-lg">
            <div className="relative w-full h-64">
              <Image
                src="/village-side.jpg" // optional second image, add to public/
                alt="Village path and trees"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="bg-emerald-50 py-12">
        <div className="max-w-5xl mx-auto px-6">
          <h4 className="text-xl font-bold text-emerald-800 text-center">Contact / Visit</h4>
          <p className="text-center text-gray-700 mt-2">Want to know more? Reach out or plan a peaceful visit.</p>

          <div className="mt-6 max-w-md mx-auto bg-white p-6 rounded-lg shadow">
            <p><strong>Email:</strong> village@example.com</p>
            <p className="mt-2"><strong>Phone:</strong> +92 300 1234567</p>
            <p className="mt-2"><strong>Address:</strong> Village Road, Near Fields</p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="w-full bg-white/90 border-t py-6 mt-8">
        <div className="max-w-5xl mx-auto px-6 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} Village Life • Built with ❤️
        </div>
      </footer>
    </main>
  );
}
