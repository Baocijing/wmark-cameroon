"use client";

import { useState } from "react";

const products = [
  {
    name: "WMARK 1209",
    category: "Hair Clippers",
    images: ["1209.JPG", "1209A.JPG", "1209B.JPG"],
  },
  {
    name: "WMARK 1638",
    category: "Hair Clippers",
    images: ["1638.JPG", "1638A.JPG", "1638B.JPG", "1638C.JPG"],
  },
  {
    name: "WMARK 2037",
    category: "Hair Clippers",
    images: ["2037.JPG"],
  },
  {
    name: "WMARK 8080",
    category: "Hair Clippers",
    images: ["8080.JPG", "8080A.JPG", "8080B.JPG", "8080C.JPG"],
  },
  {
    name: "WMARK 8635",
    category: "Trimmers",
    images: ["8635.JPG", "8635A.JPG", "8635B.JPG"],
  },
  {
    name: "WMARK 8637",
    category: "Trimmers",
    images: ["8637.JPG", "8637A.JPG", "8637B.JPG", "8637C.JPG", "8637D.JPG"],
  },
  {
    name: "WMARK AB001",
    category: "Accessories",
    images: ["AB001.JPG"],
  },
  {
    name: "WMARK ABO",
    category: "Accessories",
    images: ["ABO.JPG"],
  },
  {
    name: "WMARK NG103",
    category: "Accessories",
    images: ["NG103B.JPG", "NG103C.JPG", "NG130D.JPG"],
  },
  {
    name: "WMARK NG125",
    category: "Accessories",
    images: ["NG125.JPG", "NG125A.JPG"],
  },
  {
    name: "WMARK NG139",
    category: "Accessories",
    images: ["NG139.JPG", "NG139A.JPG"],
  },
  {
    name: "WMARK NG339",
    category: "Accessories",
    images: ["NG339.JPG", "NG339A.JPG"],
  },
  {
    name: "WMARK NG992",
    category: "Accessories",
    images: ["NG992.JPG", "NG992A.JPG"],
  },
  {
    name: "WMARK SP00",
    category: "Accessories",
    images: ["SP00.JPG"],
  },
  {
    name: "WMARK SP001",
    category: "Accessories",
    images: ["SP001.JPG"],
  },
];

export default function Home() {
  const [category, setCategory] = useState("All");
  const [selectedImages, setSelectedImages] = useState<Record<number, number>>({});

  const whatsapp = "237696111696";

  const categories = [
    "All",
    "Hair Clippers",
    "Trimmers",
    "Shavers",
    "Airbrush",
    "Accessories",
  ];

  const filteredProducts =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  return (
    <main className="min-h-screen bg-black text-white">
      <header className="flex items-center justify-between border-b border-white/10 px-6 py-5 md:px-12">
        <a href="#" className="text-3xl font-black tracking-widest">
          WMARK<span className="text-yellow-400">.</span>
          <span className="block text-xs tracking-[0.4em] text-gray-400">
            CAMEROON
          </span>
        </a>

        <a
          href={`https://wa.me/${whatsapp}`}
          className="rounded-full bg-yellow-400 px-5 py-3 font-bold text-black"
        >
          Contact Us
        </a>
      </header>

      <section className="px-6 py-28 text-center md:py-36">
        <p className="mb-6 font-bold uppercase tracking-[0.35em] text-yellow-400">
          Professional Barber Equipment
        </p>

        <h1 className="mx-auto max-w-5xl text-5xl font-black leading-tight md:text-7xl">
          UPGRADE YOUR
          <span className="block text-yellow-400">
            BARBER BUSINESS.
          </span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-gray-400">
          Discover professional WMARK clippers, trimmers, shavers,
          airbrush machines and barber accessories.
          Quality equipment for professionals who demand excellence.
        </p>

        <a
          href="#products"
          className="mt-10 inline-block rounded-full bg-yellow-400 px-9 py-4 font-bold text-black"
        >
          EXPLORE PRODUCTS →
        </a>
      </section>

      <section className="bg-zinc-950 px-6 py-20 md:px-12">
        <div className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-3">
          {[
            ["✂️", "Professional Clippers"],
            ["⚡", "Precision Trimmers"],
            ["🎨", "Airbrush Equipment"],
          ].map(([icon, title]) => (
            <div
              key={title}
              className="rounded-2xl border border-white/10 p-8 text-center"
            >
              <div className="text-5xl">{icon}</div>
              <h3 className="mt-5 font-bold">{title}</h3>
            </div>
          ))}
        </div>
      </section>

      <section id="products" className="px-6 py-24 md:px-12">
        <div className="mx-auto max-w-6xl">
          <p className="font-bold uppercase tracking-widest text-yellow-400">
            Our Collection
          </p>

          <h2 className="mt-3 text-4xl font-black">
            Explore Our Products
          </h2>

          <p className="mt-4 text-gray-400">
            Professional tools. Reliable performance. Better results.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            {categories.map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`rounded-full border px-5 py-3 text-sm ${
                  category === item
                    ? "border-yellow-400 bg-yellow-400 text-black"
                    : "border-zinc-700 text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => {
              const selected = selectedImages[index] || 0;

              return (
                <div
                  key={product.name}
                  className="rounded-2xl border border-white/10 bg-zinc-950 p-6"
                >
                  <div className="flex h-56 items-center justify-center rounded-xl bg-zinc-900">
                    <img
                      src={`/products/${product.images[selected]}`}
                      alt={product.name}
                      className="h-full w-full rounded-xl object-contain"
                    />
                  </div>

                  {product.images.length > 1 && (
                    <div className="mt-3 flex gap-2 overflow-x-auto">
                      {product.images.map((image, imageIndex) => (
                        <button
                          key={image}
                          onClick={() =>
                            setSelectedImages((previous) => ({
                              ...previous,
                              [index]: imageIndex,
                            }))
                          }
                          className={`h-14 w-14 shrink-0 rounded-lg border ${
                            selected === imageIndex
                              ? "border-yellow-400"
                              : "border-zinc-700"
                          }`}
                        >
                          <img
                            src={`/products/${image}`}
                            alt={`${product.name} view ${imageIndex + 1}`}
                            className="h-full w-full object-contain"
                          />
                        </button>
                      ))}
                    </div>
                  )}

                  <p className="mt-6 text-xs font-bold uppercase tracking-widest text-yellow-400">
                    {product.category}
                  </p>

                  <h3 className="mt-2 text-xl font-bold">
                    {product.name}
                  </h3>

                  <p className="mt-3 text-sm text-gray-400">
                    Professional WMARK equipment for barbers and grooming professionals.
                  </p>

                  <a
                    href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                      `Hello WMARK CAMEROON, I am interested in ${product.name}. Please send me more information.`
                    )}`}
                    className="mt-6 block rounded-full bg-yellow-400 px-5 py-3 text-center font-bold text-black"
                  >
                    Enquire on WhatsApp →
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-yellow-400 px-6 py-20 text-center text-black">
        <h2 className="text-4xl font-black">
          EQUIP YOUR BUSINESS.
        </h2>
        <p className="mx-auto mt-5 max-w-xl">
          Looking for professional clippers or barber equipment?
          Contact WMARK CAMEROON today.
        </p>

        <a
          href={`https://wa.me/${whatsapp}`}
          className="mt-8 inline-block rounded-full bg-black px-9 py-4 font-bold text-white"
        >
          CHAT WITH US ON WHATSAPP
        </a>
      </section>

      <footer className="px-6 py-10 text-center text-sm text-gray-500">
        © 2026 WMARK CAMEROON. All rights reserved.
        <p className="mt-2">Professional Barber Equipment Store</p>
      </footer>
    </main>
  );
}
