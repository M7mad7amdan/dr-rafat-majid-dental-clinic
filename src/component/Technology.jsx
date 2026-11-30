import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Image, PlayCircle, ScanLine, Syringe, Monitor, Check } from 'lucide-react';

const devices = [
  { id: 'scanner', title: 'الماسح الفموي الرقمي', english: 'Intraoral Scanner', Icon: ScanLine, image: '/Photos/TechnologyImg/Scanner.jpg', video: '/Videos/TechnologyVideos/Scanner.mp4', description: 'يتيح الماسح الفموي تسجيل شكل الأسنان واللثة رقميًا دون الحاجة إلى الطبعات التقليدية في الحالات المناسبة، ويدعم التخطيط للعلاجات والتركيبات.', benefits: ['طبعات رقمية للأسنان', 'دعم تصميم التركيبات', 'تجربة أكثر راحة في الحالات المناسبة'] },
  { id: 'anesthesia', title: 'التخدير الإلكتروني', english: 'Computer-controlled Anesthesia', Icon: Syringe, image: '/Photos/TechnologyImg/Anesthesia.jpg', video: '/Videos/TechnologyVideos/Anesthesia.mp4', description: 'تساعد تقنية التخدير الإلكتروني على التحكم في معدل تدفق مادة التخدير الموضعي، بهدف تحسين راحة المريض أثناء إعطاء التخدير.', benefits: ['تحكم في تدفق المخدر', 'دعم راحة المريض', 'إعطاء التخدير وفق احتياجات الحالة'] },
  { id: 'exocad', title: 'التصميم الرقمي باستخدام exocad', english: 'Digital Dental Design', Icon: Monitor, image: '/Photos/TechnologyImg/Exocad.jpg', video: '/Videos/TechnologyVideos/Exocad.mp4', description: 'يساعد برنامج exocad على تصميم التركيبات السنية رقميًا ودراسة الشكل والتناسق ضمن خطة العلاج المناسبة لكل حالة.', benefits: ['تصميم التركيبات رقميًا', 'دراسة التناسق والشكل', 'دعم التخطيط العلاجي'] },
];

function DeviceMedia({ device }) {
  const [failed, setFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  return (
    <div className="grid gap-4">
      <figure className="relative overflow-hidden rounded-[26px] border border-[#E2D5C3] bg-[#F1EADA]">
        <div className="relative aspect-[16/10]">
          {!failed ? <img src={device.image} alt={`${device.title} أثناء الاستخدام`} loading="lazy" onError={() => setFailed(true)} className="h-full w-full object-cover" /> : <div className="flex h-full flex-col items-center justify-center gap-3 text-[#89634A]"><device.Icon size={64} strokeWidth={1} /><p>صورة الجهاز غير متاحة حاليًا</p></div>}
        </div>
        <figcaption className="flex items-center gap-2 border-t border-[#E2D5C3] px-5 py-3 text-sm font-medium text-[#89634A]"><Image size={17} /> التقنية أثناء الاستخدام</figcaption>
      </figure>
      <details className="group overflow-hidden rounded-2xl border border-[#E2D5C3] bg-[#0E2B49] text-white">
        <summary className="flex cursor-pointer list-none items-center gap-4 p-4 sm:p-5 [&::-webkit-details-marker]:hidden"><PlayCircle size={32} className="shrink-0 text-[#D7B99E]" strokeWidth={1.5}/><div className="flex-1"><p className="font-bold">شاهد التقنية أثناء العمل</p><p className="mt-1 text-xs text-[#E2D5C3]">فيديو توضيحي</p></div><ArrowLeft size={19} className="transition-transform group-open:-rotate-90" /></summary>
        <VideoPanel device={device} failed={videoFailed} onError={() => setVideoFailed(true)} />
      </details>
    </div>
  );
}

function VideoPanel({ device, failed, onError }) {
  return <div className="border-t border-white/15 p-3">{failed ? <p className="p-6 text-center text-sm text-[#F1EADA]">الفيديو غير متاح حاليًا.</p> : <video controls playsInline preload="none" poster={device.image} src={device.video} onError={onError} className="aspect-video w-full rounded-xl bg-black" aria-label={`فيديو ${device.title}`} />}</div>;
}

export default function Technology() {
  const [active, setActive] = useState(0);
  const reduced = Boolean(useReducedMotion());
  const device = devices[active];
  const move = (step) => setActive((current) => (current + step + devices.length) % devices.length);
  return (
    <section id="technology" dir="rtl" aria-labelledby="technology-heading" className="relative isolate scroll-mt-28 overflow-hidden bg-[#FAF8F3] px-5 py-16 text-[#0E2B49] sm:px-10 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-48 h-[480px] w-[480px] rounded-full border border-[#A37E63]/15" />
      <div className="relative mx-auto max-w-7xl">
        <motion.header initial={reduced ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : .7 }} className="mb-10 text-center lg:mb-16">
          <p className="mb-3 text-sm font-bold text-[#89634A]">التقنيات الحديثة</p>
          <h2 id="technology-heading" className="text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[1.4]">التكنولوجيا في عياداتنا</h2>
          <div className="mx-auto my-5 h-[2px] w-16 bg-[#A37E63]" />
          <p className="mx-auto max-w-xl text-base leading-8 text-[#52616C] sm:text-lg">تقنيات حديثة تدعم دقّة التشخيص وجودة العناية.</p>
        </motion.header>
        <div role="group" aria-label="اختيار التقنية" className="mb-8 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-4">
          {devices.map(({ id, title, Icon }, index) => <button key={id} type="button" aria-pressed={active === index} onClick={() => setActive(index)} className={`relative flex min-h-16 items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-right font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#89634A] ${active === index ? 'border-[#0E2B49] bg-[#0E2B49] text-white' : 'border-[#E2D5C3] bg-[#F1EADA]/50 hover:bg-[#F1EADA]'}`}><Icon size={22} className="shrink-0 text-[#A37E63]"/><p className="relative flex-1 text-sm sm:text-base">{title}</p>{active === index && <motion.div layoutId="technology-active" transition={{ duration: reduced ? 0 : .3 }} className="absolute inset-x-4 bottom-0 h-[3px] rounded-full bg-[#D7B99E]" />}</button>)}
        </div>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={device.id} initial={reduced ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -10 }} transition={{ duration: reduced ? 0 : .3 }} className="grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <DeviceMedia device={device} />
            <div className="lg:pt-7">
              <div className="mb-5 flex items-center gap-3 text-sm font-semibold text-[#89634A]"><p dir="ltr">{String(active + 1).padStart(2,'0')} / {String(devices.length).padStart(2,'0')}</p><div className="h-px w-12 bg-[#A37E63]" /></div>
              <p dir="ltr" className="text-right text-sm font-medium tracking-wide text-[#89634A]">{device.english}</p>
              <h3 className="mt-3 text-3xl font-bold leading-[1.5] sm:text-4xl">{device.title}</h3>
              <p className="mt-5 text-base leading-[2.1] text-[#52616C] sm:text-lg">{device.description}</p>
              <div className="mt-7 border-t border-[#E2D5C3] pt-6"><h4 className="mb-4 text-lg font-bold">كيف يستفيد المريض؟</h4><ul className="space-y-4">{device.benefits.map(benefit => <li key={benefit} className="flex items-center gap-3 text-[#0E2B49]"><div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F1EADA] text-[#89634A]"><Check size={17}/></div>{benefit}</li>)}</ul></div>
            </div>
          </motion.div>
        </AnimatePresence>
        <div className="mt-8 flex items-center justify-between border-t border-[#E2D5C3] pt-5"><button type="button" onClick={() => move(-1)} className="flex min-h-12 items-center gap-2 rounded-full border border-[#A37E63]/50 px-4 font-semibold hover:bg-[#F1EADA]"><ArrowRight size={18}/> السابق</button><button type="button" onClick={() => move(1)} className="flex min-h-12 items-center gap-2 rounded-full bg-[#0E2B49] px-5 font-semibold text-white hover:bg-[#244660]">التالي <ArrowLeft size={18}/></button></div>
      </div>
    </section>
  );
}
