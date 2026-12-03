import Image from "next/image";
import Link from "next/link";

const PHONE = "2539700858";
const PHONE_DISPLAY = "(253) 970-0858";
const SMS_HREF = `sms:+12539700858?body=Hi! I'd like a quick quote for auto detailing.`;
const BLUE = "#1BBDD4";
const NAVY = "#0D1B2A";
const NAVY_DARK = "#071018";
const ORANGE = "#F59E0B";

const reviews = [
  { text: "They came out to my office parking lot. Couldn't have been easier.", author: "Rachel W., South Hill" },
  { text: "Best detail I've ever had. The interior shampoo on my seats was night and day.", author: "Jen D., Puyallup" },
];

export default function Home() {
  return (
    <main className="min-h-screen" style={{ backgroundColor: NAVY }}>

      {/* NAV — sticky, content scrolls under */}
      <nav style={{ backgroundColor: NAVY_DARK, borderBottom: "1px solid rgba(27,189,212,0.15)", position: "sticky", top: 0, zIndex: 50, overflow: "visible" }}>
        <div className="max-w-5xl mx-auto px-6 py-3 flex items-center justify-between" style={{ overflow: "visible" }}>
          <div style={{
            position: "relative",
            zIndex: 51,
            overflow: "visible",
            marginBottom: "-44px",
            transform: "rotate(-8deg)",
            transformOrigin: "center center",
          }}>
            <Image
              src="/crisp-logo-new.png"
              alt="Crisp Auto Detailers"
              width={148}
              height={148}
              className="object-contain"
            />
          </div>
          <div className="flex items-center gap-4">
            <Link href="/blog" className="text-sm font-semibold hidden sm:block" style={{ color: BLUE }}>Tips &amp; Guides</Link>
            <a href={`tel:${PHONE}`} className="text-sm font-bold px-5 py-2 rounded-full" style={{ backgroundColor: BLUE, color: "#fff" }}>
              {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative text-center px-6 pt-20 pb-14 overflow-hidden" style={{ backgroundColor: NAVY_DARK }}>
        <div className="absolute inset-0 z-0">
          <div style={{ position: "absolute", top: "-25%", left: "-15%", right: "-15%", bottom: "-15%" }}>
            <Image src="/ba-raptor.jpg" alt="" fill className="object-cover" style={{ objectPosition: "center 45%", opacity: 0.8 }} />
          </div>
          <div className="absolute inset-0" style={{ background: `linear-gradient(to bottom, rgba(7,16,24,0.5) 0%, rgba(7,16,24,0.35) 50%, rgba(7,16,24,0.7) 100%)` }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="mb-3">
            <span className="block text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">MOBILE DETAILING</span>
            <span className="block text-4xl md:text-6xl" style={{ fontFamily: "'Dancing Script', cursive", color: BLUE, lineHeight: 1.2 }}>We come to you!</span>
          </h1>
          <p className="text-gray-400 text-sm tracking-widest">
            Puyallup · South Hill · Sumner · Orting · Edgewood · Pierce County
          </p>
        </div>
      </section>

      {/* PROMO BANNER */}
      <div className="text-center text-sm font-bold py-3 px-4 tracking-wide" style={{ backgroundColor: "#B91C1C", color: "#15803D", textShadow: "-1px -1px 0 #fff, 1px -1px 0 #fff, -1px 1px 0 #fff, 1px 1px 0 #fff" }}>
        🎁 Great Holiday Gift Idea — $20 OFF any $200 Crisp Gift Card! 🎄
      </div>

      {/* VALUE PROPS */}
      <section className="py-10 px-6" style={{ backgroundColor: NAVY }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { icon: "🚗", title: "We Come To You", sub: "No drop-off, no waiting rooms, no wasted time" },
            { icon: "🛡️", title: "Real Ceramic Protection", sub: "Every tier includes genuine ceramic — not just wax" },
            { icon: "✓", title: "Transparent Pricing", sub: "Sized fairly by vehicle — no surprise upcharges" },
            { icon: "🏠", title: "Local & Trusted", sub: "Family-run, proudly serving the South Sound" },
          ].map((v) => (
            <div key={v.title} className="px-2">
              <div className="text-2xl mb-2">{v.icon}</div>
              <p className="font-bold text-white text-sm mb-1">{v.title}</p>
              <p className="text-gray-500 text-xs leading-snug">{v.sub}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6"><div style={{ height: 1, backgroundColor: "rgba(255,255,255,0.07)" }} /></div>

      {/* PACKAGES */}
      <section className="py-12 px-6" style={{ backgroundColor: NAVY }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center text-xl font-black mb-8 tracking-wide" style={{ color: BLUE }}>
            Full Detail Packages
          </h2>

          <div className="grid md:grid-cols-3 gap-4 mb-5">
            {[
              { name: "ESSENTIAL", desc: "Hand wash, wheels & tires, full interior vacuum & wipe-down, 3-month ceramic sealant" },
              { name: "PREMIUM", desc: "Everything in Essential + wheel & tire deep clean (barrel + dressing), carpet & seat shampoo, 6-month ceramic", highlight: true },
              { name: "ELITE", desc: "Everything in Premium + clay bar decon, leather conditioning, 12-month ceramic" },
            ].map((pkg) => (
              <div key={pkg.name} className="rounded-xl px-5 py-4 text-center"
                style={{
                  backgroundColor: pkg.highlight ? "rgba(27,189,212,0.1)" : "rgba(255,255,255,0.03)",
                  border: pkg.highlight ? `1.5px solid ${BLUE}` : "1px solid rgba(255,255,255,0.08)",
                }}>
                <p className="font-black text-white text-sm tracking-widest mb-2">{pkg.name}</p>
                <p className="text-gray-400 text-xs leading-relaxed">{pkg.desc}</p>
              </div>
            ))}
          </div>

          {/* Complimentary Crisp Care hook */}
          <div className="rounded-xl px-5 py-3 mb-5 flex items-start gap-3" style={{ backgroundColor: "rgba(27,189,212,0.05)", border: "1px solid rgba(27,189,212,0.15)" }}>
            <span style={{ color: BLUE, fontSize: 14, flexShrink: 0, marginTop: 2 }}>✦</span>
            <p className="text-xs text-gray-400 leading-relaxed">
              <span className="font-semibold text-white">Premium, Elite & Signature customers</span> receive a complimentary Crisp Care maintenance visit 1 month after your service — so you can see what &ldquo;always looking like this&rdquo; actually feels like before you decide if it&apos;s for you.
            </p>
          </div>

          <div className="rounded-xl overflow-hidden mb-5" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
            <div className="grid grid-cols-4" style={{ backgroundColor: "rgba(7,16,24,0.8)" }}>
              <div className="px-5 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Vehicle Size</div>
              {["Essential", "Premium", "Elite"].map((h) => (
                <div key={h} className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-center" style={{ color: BLUE }}>{h}</div>
              ))}
            </div>
            {[
              { label: "Sedan / Coupe", prices: [199, 259, 339] },
              { label: "Mid-size SUV / Truck", prices: [229, 289, 369] },
              { label: "Full-size SUV / Truck", prices: [259, 319, 399] },
            ].map((row, i) => (
              <div key={row.label} className="grid grid-cols-4"
                style={{ backgroundColor: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                <div className="px-5 py-4 text-sm font-semibold text-white">{row.label}</div>
                {row.prices.map((p, j) => (
                  <div key={j} className="px-5 py-4 text-sm font-bold text-center text-white">${p}</div>
                ))}
              </div>
            ))}
          </div>

          {/* Ceramic warranty callout */}
          <div className="rounded-xl px-6 py-4" style={{ backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)" }}>
            <p className="text-xs font-bold text-white mb-1">🛡️ Ceramic Coating Warranty</p>
            <p className="text-gray-500 text-xs leading-relaxed">
              Your ceramic coating is only as durable as how it&apos;s maintained. The wrong soap, a dirty rag, or one automatic car wash can undo months of protection. That&apos;s why our ceramic coating warranty is exclusively available to{" "}
              <a href="/crisp-care" style={{ color: BLUE }}>Crisp Care maintenance plan</a>
              {" "}customers — we keep the coating performing exactly as rated.
            </p>
          </div>
        </div>
      </section>

      {/* INTERIOR / EXTERIOR ONLY */}
      <section className="px-6 pb-10" style={{ backgroundColor: NAVY }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 text-center mb-4">Just the Interior or Exterior?</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {[
              { name: "Interior Only", desc: "Full vacuum, all surfaces, shampoo & wipe-down", prices: ["$159", "$189", "$219"] },
              { name: "Exterior Only", desc: "Hand wash, foam bath, wheels & tires, ceramic sealant", prices: ["$179", "$209", "$239"] },
            ].map((item) => (
              <div key={item.name} className="flex items-center justify-between px-5 py-4 rounded-xl gap-4"
                style={{ backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <div>
                  <p className="font-bold text-white text-sm">{item.name}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{item.desc}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-bold text-xs" style={{ color: BLUE }}>{item.prices.join(" · ")}</p>
                  <p className="text-gray-600 text-xs mt-0.5">Sedan · Mid · Full</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE */}
      <section className="px-6 pb-12">
        <div className="max-w-5xl mx-auto rounded-xl px-8 py-8 text-center" style={{ backgroundColor: "#0A2540", border: `1px solid ${BLUE}22` }}>
          <p className="text-xs font-black uppercase tracking-widest text-white mb-1">Signature — Pre-Sale Detail</p>
          <p className="text-gray-400 text-sm mb-4">Our most complete detail. The one to book if you&apos;re selling.</p>
          <p className="text-4xl font-black mb-4" style={{ color: BLUE }}>$450 – $530</p>
          <p className="text-gray-400 text-xs max-w-xl mx-auto leading-relaxed">
            Elite protection, plus engine bay detail, black trim restoration, gas cap detail, exhaust tip polish, glass ceramic protection & scratch touch-up. Buyers pay $500–$2,000 more for a car that shows this kind of care.
          </p>
        </div>
      </section>

      {/* ADD-ONS */}
      <section className="px-6 pb-12">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-500 text-center mb-5">Popular Add-Ons</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
            {[
              { name: "Pet Hair & Odor", price: "$30–70" },
              { name: "Engine Bay Detail", price: "$50" },
              { name: "Headlight Restoration", price: "$79" },
              { name: "Clay Bar Treatment", price: "$45–65" },
              { name: "Black Trim Restoration", price: "$60–90" },
              { name: "Carpet & Seat Shampoo", price: "$30–60" },
              { name: "Leather Conditioning", price: "$30–50" },
              { name: "Glass Ceramic (windshield)", price: "$60" },
              { name: "Interior Ceramic Coating", price: "$200" },
            ].map((addon) => (
              <div key={addon.name} className="flex items-center justify-between px-4 py-3 rounded-lg"
                style={{ backgroundColor: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}>
                <span className="text-gray-300 text-xs">{addon.name}</span>
                <span className="text-xs font-bold ml-2 whitespace-nowrap" style={{ color: BLUE }}>{addon.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6"><div style={{ height: 1, backgroundColor: "rgba(255,255,255,0.07)" }} /></div>

      {/* GALLERY */}
      <section className="py-12 px-6" style={{ backgroundColor: NAVY }}>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center text-xl font-black mb-8 tracking-wide" style={{ color: BLUE }}>Our Work</h2>

          <div className="rounded-xl overflow-hidden mb-4 w-full">
            <img src="/hero-exterior-detail.jpg" alt="Exterior Detail - Paint Correction &amp; Ceramic Coating" style={{ width: "100%", height: "auto", display: "block" }} />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { src: "/ba-raptor.jpg", alt: "Ford Raptor exterior detail before and after - paint correction and ceramic coating Puyallup WA" },
              { src: "/ba-interior.jpg", alt: "Car interior before and after detailing - seats and dashboard deep cleaned by mobile detailer" },
              { src: "/ba-cargo.jpg", alt: "Cargo area before and after auto detail - professional deep cleaning South Pierce County" },
              { src: "/ba-mats.jpg", alt: "Floor mats before and after mobile detailing - carpet shampoo service Puyallup WA" },
            ].map(({ src, alt }) => (
              <div key={src} className="rounded-xl overflow-hidden relative" style={{ aspectRatio: "4/3" }}>
                <Image src={src} alt={alt} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CRISP CARE */}
      <section className="py-14 px-6" style={{ backgroundColor: NAVY_DARK }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest mb-3" style={{ color: BLUE }}>Maintenance Plan</p>
            <h2 className="text-2xl md:text-3xl font-black text-white mb-3 leading-tight">
              Crisp Care — Never Think About<br className="hidden md:block" /> Your Car&apos;s Next Wash Again
            </h2>
            <p className="text-gray-400 text-sm max-w-2xl mx-auto leading-relaxed">
              We come to you on a set schedule so your car always looks like the day we finished it — no re-booking, no reminding, no letting it slide back to &ldquo;needs a full detail again.&rdquo;
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 items-start">
            {/* Pricing */}
            <div>
              <div className="rounded-xl overflow-hidden mb-3" style={{ border: "1px solid rgba(255,255,255,0.1)" }}>
                <div className="grid grid-cols-2" style={{ backgroundColor: "rgba(7,16,24,0.9)" }}>
                  <div className="px-5 py-3 text-xs font-bold text-gray-400 uppercase tracking-wider">Vehicle Size</div>
                  <div className="px-5 py-3 text-xs font-bold uppercase tracking-wider text-center" style={{ color: BLUE }}>Monthly</div>
                </div>
                {[
                  { label: "Sedan / Coupe", monthly: "$89/mo", prepay: "$899/yr" },
                  { label: "Mid-size SUV / Truck", monthly: "$109/mo", prepay: "$1,099/yr" },
                  { label: "Full-size SUV / Truck", monthly: "$129/mo", prepay: "$1,299/yr" },
                ].map((row, i) => (
                  <div key={row.label} className="grid grid-cols-2"
                    style={{ backgroundColor: i % 2 === 0 ? "rgba(255,255,255,0.02)" : "transparent", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                    <div className="px-5 py-4">
                      <p className="text-sm font-semibold text-white">{row.label}</p>
                    </div>
                    <div className="px-5 py-4 text-center">
                      <p className="text-sm font-bold text-white">{row.monthly}</p>
                      <p className="text-xs text-gray-600 mt-0.5">or {row.prepay}</p>
                    </div>
                  </div>
                ))}
                <div className="px-5 py-3 text-center text-xs text-gray-600" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                  Month-to-month. Pause or cancel anytime — no contracts.
                </div>
              </div>
            </div>

            {/* Why Crisp Care */}
            <div className="space-y-4">
              <div className="rounded-xl px-6 py-5" style={{ backgroundColor: "rgba(27,189,212,0.06)", border: "1px solid rgba(27,189,212,0.15)" }}>
                <p className="text-sm font-bold text-white mb-2">Why ceramic coating customers need Crisp Care</p>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Your ceramic coating is only as durable as how it&apos;s maintained. The wrong soap, a dirty rag, or a single automatic car wash can undo months of protection. Our ceramic coating warranty is exclusively available to Crisp Care customers — we keep the coating performing exactly as it&apos;s rated.
                </p>
              </div>
              <div className="rounded-xl px-6 py-5" style={{ backgroundColor: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)" }}>
                <p className="text-sm font-bold text-white mb-2">✦ Try it before you commit</p>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Every Premium, Elite, and Signature detail comes with a complimentary Crisp Care visit 1 month after your service. See what &ldquo;always looking like this&rdquo; actually feels like — then decide.
                </p>
              </div>
              <a href={`tel:${PHONE}`} className="flex items-center justify-center gap-2 text-sm font-bold px-6 py-3 rounded-full hover:opacity-90 transition-opacity" style={{ backgroundColor: BLUE, color: "#fff" }}>
                📞 Ask About Crisp Care
              </a>
              <a href={SMS_HREF} className="flex items-center justify-center gap-2 text-sm font-semibold px-6 py-3 rounded-full hover:opacity-90 transition-opacity" style={{ border: `1.5px solid ${BLUE}`, color: BLUE }}>
                💬 Text for a Quick Quote
              </a>
              <p className="text-center text-xs text-gray-600 mt-2">
                No prior service needed — <a href="/crisp-care" style={{ color: BLUE }}>learn how it works →</a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="py-10 px-6" style={{ backgroundColor: NAVY_DARK }}>
        <p className="text-center text-xs font-bold uppercase tracking-widest mb-6" style={{ color: BLUE }}>
          What Our Customers Are Saying
        </p>
        <div className="max-w-3xl mx-auto grid sm:grid-cols-2 gap-4">
          {reviews.map((r, i) => (
            <div key={i} className="rounded-xl px-6 py-5" style={{ backgroundColor: "rgba(27,189,212,0.06)", border: "1px solid rgba(27,189,212,0.15)" }}>
              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, s) => <span key={s} style={{ color: ORANGE, fontSize: 13 }}>★</span>)}
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-3">&ldquo;{r.text}&rdquo;</p>
              <p className="text-xs font-semibold" style={{ color: BLUE }}>— {r.author}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICE AREAS */}
      <div className="py-8 px-6" style={{ borderTop: "1px solid rgba(27,189,212,0.08)", backgroundColor: NAVY_DARK }}>
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-widest mb-4" style={{ color: BLUE }}>Service Areas</p>
          <div className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            {[
              { href: "/", label: "Puyallup" },
              { href: "/mobile-detailing-south-hill-wa", label: "South Hill" },
              { href: "/mobile-detailing-sumner-wa", label: "Sumner" },
              { href: "/mobile-detailing-orting-wa", label: "Orting" },
              { href: "/mobile-detailing-edgewood-wa", label: "Edgewood" },
              { href: "/mobile-detailing-tacoma-wa", label: "Tacoma" },
              { href: "/mobile-detailing-auburn-wa", label: "Auburn" },
            ].map(({ href, label }) => (
              <Link key={href} href={href} className="font-semibold hover:opacity-80 transition-opacity" style={{ color: "rgba(255,255,255,0.6)" }}>
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* CTA FOOTER */}
      <section className="py-14 px-6 text-center" style={{ backgroundColor: NAVY_DARK }}>
        <div className="max-w-xl mx-auto">
          <p className="text-5xl md:text-6xl mb-2" style={{ fontFamily: "'Dancing Script', cursive", color: BLUE, lineHeight: 1.2 }}>
            Keep It Crisp.
          </p>
          <h2 className="text-2xl font-black text-white">Book Your Detail Today</h2>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mt-6 mb-4">
            <a href={`tel:${PHONE}`} className="inline-flex items-center justify-center gap-2 text-xl font-black px-10 py-4 rounded-full hover:opacity-90 transition-opacity" style={{ backgroundColor: BLUE, color: "#fff" }}>
              📞 {PHONE_DISPLAY}
            </a>
            <a href={SMS_HREF} className="inline-flex items-center justify-center gap-2 text-lg font-bold px-8 py-4 rounded-full hover:opacity-90 transition-opacity" style={{ border: `2px solid ${BLUE}`, color: BLUE }}>
              💬 Text for a Quote
            </a>
          </div>
          <p className="text-gray-500 text-xs">
            crispautodetailers.com · Fully Insured
          </p>
        </div>
      </section>


      {/* Spacer so sticky bar doesn't cover content on mobile */}
      <div className="h-20 sm:hidden" />

      {/* Sticky bottom CTA bar — mobile only */}
      <div className="fixed bottom-0 left-0 right-0 z-50 flex sm:hidden" style={{ backgroundColor: "#071018", borderTop: "1px solid rgba(27,189,212,0.35)" }}>
        <a
          href={SMS_HREF}
          className="flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold"
          style={{ color: BLUE, borderRight: "1px solid rgba(27,189,212,0.2)" }}
        >
          💬 Text for a Quote
        </a>
        <a
          href={`tel:${PHONE}`}
          className="flex-1 flex items-center justify-center gap-2 py-4 text-sm font-bold text-white"
          style={{ backgroundColor: BLUE }}
        >
          📞 Call Now
        </a>
      </div>
    </main>
  );
}
