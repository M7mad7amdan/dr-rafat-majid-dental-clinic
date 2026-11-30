import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowUpLeft, Award, GraduationCap, ChevronLeft, ChevronRight, X, FileBadge } from "lucide-react";

const DOCTOR_IMAGE = "/Photos/HeroImg/DoctorImg.JPEG";

const certificates = [
  {
    "title": "التصميم الرقمي للابتسامة وتركيبات الأسنان",
    "image": "/Photos/CertificatesImg/01-exocad.webp",
    "description": "تدرّب د. رأفت عمليًا على تصميم الابتسامات وتركيبات الأسنان ببرنامج exocad، بما فيها الأسنان التي تُثبَّت على الزرعات. أُقيم التدريب في مركز فوكسل واي بالقاهرة بإشراف د. مصطفى صلاح."
  },
  {
    "title": "تصميم الابتسامة بالقشور التجميلية (الفينيرز)",
    "image": "/Photos/CertificatesImg/02-veneers-leeds.webp",
    "description": "أتمّ د. رأفت ٥٠ ساعة تدريبية في تصميم القشور التجميلية (الفينيرز) والتخطيط للعلاج بها لدى Leeds Training College البريطانية. ومن تفاصيل هذا التخطيط اختيار طول الأسنان وشكل حوافها بما ينسجم مع الابتسامة."
  },
  {
    "title": "التدريب على الفينيرز بإشراف د. محمد شمس",
    "image": "/Photos/CertificatesImg/03-veneers-a2z.webp",
    "description": "توثّق شهادة A2Z مشاركة د. رأفت في دورة القشور التجميلية بإشراف د. محمد شمس، بواقع ٥٠ ساعة تدريبية."
  },
  {
    "title": "زراعة الأسنان وتعويض الأسنان المفقودة",
    "image": "/Photos/CertificatesImg/04-implants.webp",
    "description": "أتمّ د. رأفت برنامجًا من ١٨٠ ساعة في زراعة الأسنان لدى Leeds Training College البريطانية، شمل أساسيات تعويض الأسنان المفقودة بالزرعات وتقنيات الزراعة المتقدّمة."
  },
  {
    "title": "علاج العصب والحفاظ على السنّ الطبيعي",
    "image": "/Photos/CertificatesImg/05-endo-novodux.webp",
    "description": "أكمل د. رأفت برنامج MAX لعلاج العصب في أكاديمية Novodux، بواقع ١٢٠ ساعة شملت أساسيات علاج قنوات الجذور وتقنياته المتقدّمة، بهدف الحفاظ على السنّ الطبيعي متى أمكن."
  },
  {
    "title": "علاج العصب بإشراف د. مصطفى أنور",
    "image": "/Photos/CertificatesImg/06-endo-esoi.webp",
    "description": "توثّق الجمعية المصرية لطب زراعة الفم والأسنان (ESOI) ساعات برنامج MAX لعلاج العصب الذي تلقّاه د. رأفت في القاهرة بإشراف د. مصطفى أنور."
  },
  {
    "title": "عضوية نقابة أطباء الأسنان الفلسطينية",
    "image": "/Photos/CertificatesImg/07-membership.webp",
    "description": "د. رأفت ماجد عضو مسجّل في نقابة أطباء الأسنان الفلسطينية."
  },
  {
    "title": "زراعة الأسنان بإشراف د. عمرو إكرام",
    "image": "/Photos/CertificatesImg/08-implants-a2z.webp",
    "description": "توثّق شهادة A2Z مشاركة د. رأفت في برنامج زراعة الأسنان الأساسي والمتقدّم بإشراف د. عمرو إكرام، بواقع ١٨٠ ساعة تدريبية."
  },
  {
    "title": "التدريب النظري والعملي في علاج العصب",
    "image": "/Photos/CertificatesImg/09-endo-aihs.webp",
    "description": "تشهد وثيقة المعهد الأمريكي لعلوم الرعاية الصحية (AIHS) بإتمام د. رأفت المتطلبات النظرية والعملية لبرنامج MAX في علاج العصب بمستوييه الأساسي والمتقدّم."
  },
  {
    "title": "التدريب في تجميل الوجه",
    "image": "/Photos/CertificatesImg/10-facial-aesthetics.webp",
    "description": "أتمّ د. رأفت ٢٤ ساعة من التعليم المستمر في تجميل الوجه مع د. نوري عادل في القاهرة، وفق سجلّ الجمعية المصرية لطب زراعة الفم والأسنان (ESOI)."
  },
  {
    "title": "المؤتمر العربي لطب الأسنان",
    "image": "/Photos/CertificatesImg/11-adc.webp",
    "description": "حضر د. رأفت ٢٠ ساعة علمية ضمن المؤتمر العربي الخامس لطب الأسنان في جامعة مصر للعلوم والتكنولوجيا، لمتابعة المستجدّات في طب الأسنان."
  }
];

const specialties = [
  "التصميم الرقمي للابتسامة وتركيبات الأسنان باستخدام exocad",
  "تجميل الأسنان بالقشور الخزفية (الفينيرز)",
  "زراعة الأسنان بمستوييها الأساسي والمتقدّم",
  "علاج العصب وتقنيات علاج قنوات الجذور المتقدّمة",
  "تجميل الوجه اللاجراحي",
];

const ease = [0.22, 1, 0.36, 1];

function CertificateGallery({ dialogRef, index, setIndex, reduced, galleryOpen }) {
  const current = certificates[index];
  const move = (step) => {
    if (certificates.length > 1) setIndex((previous) => (previous + step + certificates.length) % certificates.length);
  };

  return (
    <dialog
      ref={dialogRef}
      dir="rtl"
      aria-labelledby="certificate-gallery-title"
      onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? 1 : -1);
        }
      }}
      className="fixed inset-0 m-auto max-h-[92dvh] w-[calc(100%_-_24px)] max-w-[1050px] overflow-y-auto rounded-[24px] border border-brand-border bg-brand-surface p-0 text-brand-primary shadow-2xl backdrop:bg-[#0F2C48]/80 backdrop:backdrop-blur-sm sm:rounded-[32px]"
    >
      <motion.div initial={false} animate={reduced || galleryOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }} transition={{ duration: reduced ? 0 : 0.35, ease }} className="p-4 sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4 border-b border-brand-border pb-5">
          <div>
            <p className="mb-1 text-xs font-semibold text-brand-accent-dark">د. رأفت ماجد</p>
            <h3 id="certificate-gallery-title" className="text-2xl font-bold sm:text-3xl">الشهادات والخبرات</h3>
          </div>
          <button type="button" autoFocus onClick={() => dialogRef.current?.close()} aria-label="إغلاق معرض الشهادات" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-brand-border bg-white transition-colors hover:bg-brand-cream focus-visible:outline-2 focus-visible:outline-brand-accent-dark"><X size={23} /></button>
        </div>
        {current ? (
          <>
            <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden rounded-xl bg-brand-cream p-3 sm:p-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img key={current.image} src={current.image} alt={current.title} initial={reduced ? false : { opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.2 }} className="max-h-[48dvh] w-full object-contain" />
              </AnimatePresence>
            </div>
            <div className="my-4 flex items-center justify-between gap-3">
              <button type="button" aria-label="الشهادة السابقة" disabled={certificates.length < 2} onClick={() => move(-1)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-brand-border bg-white hover:bg-brand-cream disabled:opacity-30"><ChevronRight /></button>
              <div className="min-w-0 text-center" aria-live="polite"><p className="font-bold">{current.title}</p><p className="mt-1 text-xs text-brand-muted" dir="ltr">{index + 1} / {certificates.length}</p></div>
              <button type="button" aria-label="الشهادة التالية" disabled={certificates.length < 2} onClick={() => move(1)} className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-primary text-white hover:bg-brand-primary-hover disabled:opacity-30"><ChevronLeft /></button>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={current.image + "-description"} initial={reduced ? false : { opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.2 }} className="mb-5 rounded-xl border border-brand-border bg-brand-cream p-4 sm:p-6">
                <p className="text-xs font-bold text-brand-accent-dark sm:text-sm">عن الشهادة</p>
                <p className="mt-2 text-sm leading-[2] text-brand-primary sm:text-base">{current.description}</p>
              </motion.div>
            </AnimatePresence>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {certificates.map((certificate, i) => <button key={certificate.image} type="button" aria-label={`عرض ${certificate.title}`} aria-pressed={i === index} onClick={() => setIndex(i)} className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 bg-white p-1 sm:h-20 sm:w-28 ${i === index ? "border-brand-accent" : "border-brand-border"}`}><img src={certificate.image} alt="" loading="lazy" className="h-full w-full object-contain" /></button>)}
            </div>
            <a href={current.image} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-brand-accent-dark">عرض الشهادة بالحجم الأصلي <ArrowUpLeft size={16} /></a>
          </>
        ) : (
          <div className="flex min-h-[260px] flex-col items-center justify-center gap-4 rounded-2xl bg-brand-cream p-8 text-center"><FileBadge size={52} strokeWidth={1.2} className="text-brand-accent-dark" /><p className="text-lg font-bold">معرض الشهادات</p><p className="text-sm text-brand-muted">ستُضاف صور الشهادات المهنية قريبًا.</p></div>
        )}
      </motion.div>
    </dialog>
  );
}

export default function DoctorProfile() {
  const reduced = Boolean(useReducedMotion());
  const dialogRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [galleryOpen, setGalleryOpen] = useState(false);

  const openGallery = () => {
    if (!dialogRef.current || dialogRef.current.open) return;
    setIndex(0);
    dialogRef.current.showModal();
    setGalleryOpen(true);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setGalleryOpen(false);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (!galleryOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [galleryOpen]);

  const reveal = (delay = 0) => ({ initial: reduced ? false : { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 }, transition: { duration: reduced ? 0 : 0.75, delay: reduced ? 0 : delay, ease } });

  return (
    <section id="doctor" dir="rtl" aria-labelledby="doctor-profile-title" className="relative isolate scroll-mt-28 overflow-hidden bg-brand-surface px-5 py-16 text-brand-primary sm:px-10 sm:py-24 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-[1350px]">
        <motion.div {...reveal()} className="mb-10 flex items-center gap-4 border-b border-brand-border pb-5 lg:mb-16"><div className="h-px w-10 bg-brand-accent" /><p className="text-sm font-bold text-brand-accent-dark sm:text-base">تعرّف على طبيبك</p></motion.div>
        <div className="grid items-start gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <motion.figure {...reveal(0.1)} className="relative mx-auto w-full max-w-[450px] ">
            <div aria-hidden="true" className="absolute -inset-2 rounded-t-[190px] rounded-b-[24px] border border-brand-accent/60 sm:-inset-3" />
            <div className="group relative aspect-[4/5] overflow-hidden rounded-t-[190px] rounded-b-[20px] bg-brand-cream">
              <img src={DOCTOR_IMAGE} alt="الدكتور رأفت ماجد" loading="lazy" className="h-full w-full object-cover object-[50%_30%] transition-transform duration-700 motion-safe:group-hover:scale-[1.035]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brand-primary/95 via-brand-primary/60 to-transparent px-6 pb-6 pt-20 text-white"><p className="text-2xl font-bold sm:text-3xl">د. رأفت ماجد</p><p className="mt-1 text-sm text-brand-cream">طب وتجميل وزراعة الأسنان</p></div>
            </div>
            <figcaption className="mt-6 flex items-center gap-3 text-sm font-semibold text-brand-accent-dark"><GraduationCap size={25} strokeWidth={1.5} /><p>جامعة عين شمس – مصر</p></figcaption>
          </motion.figure>
          <motion.div {...reveal(0.16)}>
            <h2 id="doctor-profile-title" className="text-[clamp(2.1rem,5vw,4rem)] font-bold leading-[1.4]">د. رأفت ماجد</h2>
            <motion.div initial={reduced ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.9, ease }} className="mt-4 h-[2px] w-24 origin-right bg-brand-accent" />
            <p className="mt-6 text-lg font-bold leading-9 text-brand-accent-dark sm:text-xl">خرّيج كلية طب الأسنان، جامعة عين شمس – مصر</p>
            <p className="mt-2 text-base font-semibold leading-8 sm:text-lg">مؤسّس عيادات د. رأفت ماجد لطب وتجميل وزراعة الأسنان – رام الله</p>
            <div className="mt-6 space-y-4 text-base leading-[2.1] text-brand-muted sm:text-lg">
              <p>حاصل على العديد من الشهادات المهنية في طب الأسنان، ويحرص على تطوير خبرته ومواكبة المستجدّات العلمية والتقنيات الرقمية الحديثة.</p>
              <p>يجمع في ممارسته بين دقّة التشخيص وفهم تطلّعات المريض، ليضع لكل حالة خطة علاج مدروسة تراعي صحة الأسنان وجمال الابتسامة وراحة المريض في كل مرحلة.</p>
            </div>
            <div className="mt-8 border-t border-brand-border pt-6">
              <h3 className="mb-4 text-xl font-bold sm:text-2xl">أبرز مجالات تدريبه</h3>
              <ol className="divide-y divide-brand-border/70">
                {specialties.map((specialty, i) => <motion.li key={specialty} {...reveal(i * 0.04)} className="group flex items-start gap-4 py-3 text-base leading-8 sm:text-lg"><p aria-hidden="true" className="shrink-0 pt-0.5 text-xs font-semibold tabular-nums text-brand-accent-dark">{String(i + 1).padStart(2, "0")}</p><p className="transition-colors group-hover:text-brand-accent-dark">{specialty}</p></motion.li>)}
              </ol>
            </div>
            <motion.button type="button" onClick={openGallery} aria-haspopup="dialog" aria-expanded={galleryOpen} whileHover={reduced ? undefined : { y: -3 }} whileTap={reduced ? undefined : { scale: 0.98 }} className="group mt-8 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-brand-primary px-7 py-4 text-base font-bold text-white transition-colors hover:bg-brand-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-accent-dark sm:w-fit sm:text-lg"><Award size={22} strokeWidth={1.6} className="text-brand-border" />استعرض الشهادات<ArrowUpLeft size={20} className="transition-transform motion-safe:group-hover:-translate-x-1 motion-safe:group-hover:-translate-y-1" /></motion.button>
          </motion.div>
        </div>
      </div>
      <CertificateGallery dialogRef={dialogRef} index={index} setIndex={setIndex} reduced={reduced} galleryOpen={galleryOpen} />
    </section>
  );
}
