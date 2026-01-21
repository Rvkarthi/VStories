

import Hero from "@/components/home/Hero";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import connectDB from "@/lib/db";
import Product from "@/lib/models/Product";

export default async function Home() {
  await connectDB();
  const featuredProducts = await Product.find({ isFeatured: true }).sort({ createdAt: -1 }).limit(3).lean();
  const products = JSON.parse(JSON.stringify(featuredProducts));

  return (
    <>
      <Hero />
      <FeaturedProducts products={products} />

      {/* Philosophy Section */}
      <section className="py-24 bg-primary text-brand-bg relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-light/10 skew-x-12 transform translate-x-20" />

        <div className="container-width relative z-10 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="order-2 md:order-1 relative h-[500px] rounded-2xl overflow-hidden bg-primary-light/20">
            {/* Placeholder for philosophy image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary-light to-transparent opacity-50" />
            <div className="absolute bottom-8 left-8 p-6 border border-white/20 backdrop-blur-sm rounded-xl max-w-xs">
              <p className="italic text-sm text-white/80">&quot;Nature is not a place to visit. It is home.&quot;</p>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <span className="text-accent-gold uppercase tracking-widest text-sm font-semibold mb-4 block">Our Philosophy</span>
            <h2 className="h2-title mb-6">Rooted in Earth,<br />Backed by Science.</h2>
            <p className="text-brand-bg/80 leading-relaxed mb-8 text-lg font-light">
              At vstories, we believe that true beauty comes from nature. We source the finest organic ingredients
              from the foothills of the Himalayas to create formulations that are gentle, effective, and sustainable.
            </p>
            <ul className="space-y-4 mb-10">
              {["100% Vegan & Cruelty Free", "Sustainably Sourced", "No Parabens or Sulfates"].map((item) => (
                <li key={item} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-accent-gold" />
                  <span className="text-brand-bg/90">{item}</span>
                </li>
              ))}
            </ul>
            <button className="btn-primary text-primary bg-accent-gold hover:bg-white hover:text-primary">Discover Our Scents</button>
          </div>
        </div>
      </section>

      {/* Simple Text Testimonial / Story End */}
      <section className="py-32 text-center container-width">
        <h2 className="text-2xl md:text-3xl font-serif italic text-primary/60 max-w-4xl mx-auto leading-relaxed">
          &quot;I&apos;ve never felt my hair this alive. vstories transformed my routine into a ritual.&quot;
        </h2>
        <p className="mt-8 font-bold text-primary">— someone...</p>
      </section>
    </>
  );
}
