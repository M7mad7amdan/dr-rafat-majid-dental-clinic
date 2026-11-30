import { useEffect } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpLeft, ArrowRight, CalendarDays } from "lucide-react";
import { services, chooseServiceForBooking } from "../data/services";

const base = "https://dr-rafat-majid-dental-clinic.vercel.app";

function usePageMetadata(title, description, path, missing = false) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | عيادات د. رأفت ماجد – رام الله`;
    const entries = [["meta[name='description']", "content", description], ["link[rel='canonical']", "href", base + path], ["meta[property='og:title']", "content", document.title], ["meta[property='og:description']", "content", description], ["meta[property='og:url']", "content", base + path]];
    if (missing) entries.push(["meta[name='robots']", "content", "noindex"]);
    const changes = entries.map(([selector, attribute, value]) => {
      let node = document.head.querySelector(selector);
      const created = !node;
      if (!node) {
        node = document.createElement(selector.startsWith("link") ? "link" : "meta");
        const match = selector.match(/\[([^=]+)='([^']+)'\]/);
        node.setAttribute(match[1], match[2]);
        document.head.appendChild(node);
      }
      const previous = node.getAttribute(attribute);
      node.setAttribute(attribute, value);
      return { node, attribute, previous, created };
    });
    return () => {
      document.title = previousTitle;
      changes.forEach(({ node, attribute, previous, created }) => {
        if (created) node.remove();
        else if (previous === null) node.removeAttribute(attribute);
        else node.setAttribute(attribute, previous);
      });
    };
  }, [title, description, path, missing]);
}

export function BookingLink({ service, className = "", onBook }) {
  return (
    <Link to="/#contact" state={{ selectedDentalService: service.title }} onClick={() => { chooseServiceForBooking(service); onBook?.(); }} className={`inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#0F2C48] px-7 font-bold text-white transition-colors hover:bg-[#193B59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#805B43] ${className}`}>
      <CalendarDays size={20} aria-hidden="true" />
      احجز الخدمة
    </Link>
  );
}

function ServicePhoto({ service, className = "" }) {
  return <img src={service.image} alt={`صورة توضيحية لخدمة ${service.title}`} className={className} loading="lazy" onError={(event) => { event.currentTarget.style.visibility = "hidden"; }} />;
}

function TreatmentList({ items }) {
  return <div className="grid gap-x-7 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">{items.map((service) => <Link key={service.id} to={`/treatments/${service.id}`} className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#805B43]">
    <div className="relative aspect-[4/3] overflow-hidden rounded-t-[70px] rounded-b-xl bg-[#DCD0BE]">
      <ServicePhoto service={service} className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105" />
      <p className="absolute bottom-3 right-3 rounded-full bg-[#F1EADA] px-3 py-1 text-xs text-[#0F2C48]">صورة توضيحية</p>
    </div>
    <div className="flex items-center justify-between gap-4 border-b border-[#DCD0BE] py-5"><div><h2 className="text-xl font-bold">{service.title}</h2><p className="mt-2 text-sm text-[#625E58]">{service.subtitle}</p></div><ArrowUpLeft className="shrink-0 text-[#805B43] transition-transform motion-safe:group-hover:-translate-x-1" /></div>
  </Link>)}</div>;
}

export function Treatments() {
  usePageMetadata("علاجاتنا", "تعرّف على خدمات طب وتجميل وزراعة الأسنان في عيادات د. رأفت ماجد في رام الله.", "/treatments");
  return <section dir="rtl" className="min-h-screen bg-[#F1EADA] px-5 py-14 text-[#0F2C48] sm:px-10 lg:px-16"><div className="mx-auto max-w-7xl"><Link to="/#services" className="inline-flex items-center gap-2 text-sm font-semibold text-[#805B43]"><ArrowRight size={18}/> العودة للرئيسية</Link><h1 className="mb-4 mt-8 text-4xl font-bold sm:text-6xl">علاجاتنا</h1><p className="mb-12 max-w-2xl text-lg leading-8 text-[#625E58]">تعرّف على خيارات العناية بالأسنان، واختر العلاج الذي ترغب في معرفة المزيد عنه.</p><TreatmentList items={services}/></div></section>;
}

export function TreatmentDetail() {
  const { id } = useParams();
  const service = services.find((item) => item.id === id);
  const reduced = useReducedMotion();
  usePageMetadata(service?.title || "الصفحة غير موجودة", service ? `تفاصيل ${service.title} – بانتظار المحتوى` : "لم يتم العثور على العلاج المطلوب.", `/treatments/${id}`, true);
  if (!service) return <section dir="rtl" className="min-h-[60vh] bg-[#F1EADA] p-12 text-[#0F2C48]"><h1 className="text-3xl font-bold">العلاج غير موجود</h1><Link className="mt-6 inline-block underline" to="/treatments">جميع العلاجات</Link></section>;
  const index = services.indexOf(service);
  const related = [services[(index+1)%services.length], services[(index+2)%services.length]];
  return <section dir="rtl" className="overflow-hidden bg-[#F1EADA] text-[#0F2C48]">
    <div className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-10 lg:px-14 lg:pt-16">
      <nav aria-label="مسار الصفحة" className="mb-10 flex flex-wrap items-center gap-3 text-sm text-[#805B43]"><Link to="/">الرئيسية</Link><p>/</p><Link to="/treatments">علاجاتنا</Link><p>/</p><p className="font-semibold text-[#0F2C48]">{service.title}</p></nav>
      <motion.div key={id} initial={reduced ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduced ? 0 : 0.65 }} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <div><p className="mb-5 font-semibold text-[#805B43]">{service.subtitle}</p><h1 className="text-[clamp(2.1rem,5vw,4.4rem)] font-bold leading-[1.4]">{service.title}</h1><div className="my-6 h-[3px] w-20 bg-[#A37E63]"/><p className="text-lg leading-[2] text-[#625E58]">بانتظار المحتوى</p><BookingLink service={service} className="mt-7"/></div>
        <div className="relative mx-auto w-full max-w-xl"><div className="absolute -inset-2 rounded-t-[110px] rounded-b-[24px] border border-[#A37E63]/50" aria-hidden="true"/><div className="relative aspect-[5/4] overflow-hidden rounded-t-[100px] rounded-b-[20px] bg-[#DCD0BE]"><ServicePhoto service={service} className="h-full w-full object-cover"/><p className="absolute bottom-4 right-4 rounded-full bg-[#F1EADA] px-4 py-2 text-xs">صورة توضيحية وليست من حالات العيادة</p></div></div>
      </motion.div>
    </div>
    <div className="mx-auto max-w-7xl px-5 py-16 sm:px-10 lg:px-14"><div className="mb-14 flex flex-wrap items-center justify-between gap-5 border-b border-[#DCD0BE] pb-8"><div><h2 className="text-3xl font-bold">حالات من عياداتنا</h2><p className="mt-3 text-[#625E58]">استكشف معرض الحالات العام. لم يتم ربط حالات محددة بهذا العلاج بعد.</p></div><Link to="/#results" className="inline-flex items-center gap-2 rounded-full border border-[#A37E63] px-6 py-3 font-bold">شاهد حالاتنا <ArrowUpLeft size={18}/></Link></div><h2 className="mb-8 text-3xl font-bold">استكشف علاجات أخرى</h2><TreatmentList items={related}/><Link to="/treatments" className="mt-9 inline-flex items-center gap-2 font-bold text-[#805B43]">جميع العلاجات <ArrowUpLeft size={18}/></Link></div>
  </section>;
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => { if (!hash) window.scrollTo({ top: 0, behavior: "instant" }); }, [pathname, hash]);
  return null;
}
