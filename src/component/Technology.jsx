import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Image,
  PlayCircle,
  ScanLine,
  Syringe,
  Monitor,
  Check,
  ChevronDown,
} from "lucide-react";

const devices = [
  {
    id: "scanner",
    title: "الماسح الفموي الرقمي",
    english: "Intraoral Scanner",
    Icon: ScanLine,
    image: "/Photos/TechnologyImg/Scanner.jpg",
    video: "/Videos/TechnologyVideos/Scanner.mp4",
    description:
      "يتيح الماسح الفموي تسجيل شكل الأسنان واللثة رقميًا دون الحاجة إلى الطبعات التقليدية في الحالات المناسبة، ويدعم التخطيط للعلاجات والتركيبات.",
    benefits: [
      "طبعات رقمية للأسنان",
      "دعم تصميم التركيبات",
      "تجربة أكثر راحة في الحالات المناسبة",
    ],
  },
  {
    id: "anesthesia",
    title: "التخدير الإلكتروني",
    english: "Computer-controlled Anesthesia",
    Icon: Syringe,
    image: "/Photos/TechnologyImg/Anesthesia.jpg",
    video: "/Videos/TechnologyVideos/Anesthesia.mp4",
    description:
      "تساعد تقنية التخدير الإلكتروني على التحكم في معدل تدفق مادة التخدير الموضعي، بهدف تحسين راحة المريض أثناء إعطاء التخدير.",
    benefits: [
      "تحكم في تدفق المخدر",
      "دعم راحة المريض",
      "إعطاء التخدير وفق احتياجات الحالة",
    ],
  },
  {
    id: "exocad",
    title: "التصميم الرقمي باستخدام exocad",
    english: "Digital Dental Design",
    Icon: Monitor,
    image: "/Photos/TechnologyImg/Exocad.jpg",
    video: "/Videos/TechnologyVideos/Exocad.mp4",
    description:
      "يساعد برنامج exocad على تصميم التركيبات السنية رقميًا ودراسة الشكل والتناسق ضمن خطة العلاج المناسبة لكل حالة.",
    benefits: [
      "تصميم التركيبات رقميًا",
      "دراسة التناسق والشكل",
      "دعم التخطيط العلاجي",
    ],
  },
];

const EASE = [0.22, 1, 0.36, 1];

function DeviceInformation({ device }) {
  return (
    <div className="px-5 pb-7 pt-6 sm:px-8 sm:pb-9 sm:pt-8">
      <p
        dir="ltr"
        className="text-right text-xs font-medium tracking-wide text-brand-accent-dark sm:text-sm"
      >
        {device.english}
      </p>

      <h3 className="mt-3 text-2xl font-bold leading-[1.5] text-brand-primary sm:text-3xl">
        {device.title}
      </h3>

      <div className="mt-4 h-[2px] w-12 rounded-full bg-brand-accent" />

      <p className="mt-5 text-sm leading-[2.1] text-brand-muted sm:text-base">
        {device.description}
      </p>

      <div className="mt-6 border-t border-brand-border pt-6">
        <h4 className="mb-5 text-lg font-bold text-brand-primary">
          كيف يستفيد المريض؟
        </h4>

        <ul className="space-y-4">
          {device.benefits.map((benefit) => (
            <li
              key={benefit}
              className="flex items-center gap-3 text-sm leading-7 text-brand-primary sm:text-base"
            >
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-accent/10 text-brand-accent-dark">
                <Check size={17} strokeWidth={1.8} />
              </div>

              {benefit}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function VideoPanel({ device, failed, onError }) {
  return (
    <div className="border-t border-white/15 p-3">
      {failed ? (
        <p className="p-6 text-center text-sm text-brand-cream">
          الفيديو غير متاح حاليًا.
        </p>
      ) : (
        <video
          controls
          playsInline
          preload="none"
          poster={device.image}
          src={device.video}
          onError={onError}
          className="aspect-video w-full rounded-xl bg-black"
          aria-label={`فيديو ${device.title}`}
        />
      )}
    </div>
  );
}

function DeviceMedia({ device, reduced }) {
  const [failed, setFailed] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);

  const informationId = `technology-info-${device.id}`;

  return (
    <div className="grid gap-4">
      <figure className="relative overflow-hidden rounded-[26px] border border-brand-border bg-brand-cream">
        <div className="relative aspect-[16/10] max-h-[520px] overflow-hidden">
          {!failed ? (
            <img
              src={device.image}
              alt={`${device.title} أثناء الاستخدام`}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full flex-col items-center justify-center gap-4 px-4 text-center text-brand-accent-dark">
              <device.Icon
                size={58}
                strokeWidth={1}
                aria-hidden="true"
              />

              <p className="text-sm sm:text-base">
                صورة الجهاز غير متاحة حاليًا
              </p>
            </div>
          )}
        </div>

        <figcaption className="flex items-center justify-between gap-2 border-t border-brand-border px-3 py-3 sm:gap-4 sm:px-5 sm:py-4">
          <div className="flex min-w-0 items-center gap-1.5 text-[11px] font-medium text-brand-accent-dark sm:gap-2 sm:text-sm">
            <Image
              size={17}
              className="shrink-0"
              aria-hidden="true"
            />

            <p>التقنية أثناء الاستخدام</p>
          </div>

          <motion.button
            type="button"
            aria-expanded={infoOpen}
            aria-controls={informationId}
            onClick={() => setInfoOpen((current) => !current)}
            whileTap={reduced ? undefined : { scale: 0.96 }}
            className={`flex min-h-11 shrink-0 items-center justify-center gap-1 rounded-full border px-2.5 py-2 text-[11px] font-bold transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent sm:gap-2 sm:px-5 sm:text-sm ${
              infoOpen
                ? "border-brand-primary bg-brand-primary text-white"
                : "border-brand-accent/50 bg-transparent text-brand-primary hover:border-brand-primary hover:bg-brand-primary hover:text-white"
            }`}
          >
            {infoOpen
              ? "إغلاق المعلومات"
              : "اقرأ أكثر عن الجهاز"}

            <motion.div
              animate={{ rotate: infoOpen ? 180 : 0 }}
              transition={{
                duration: reduced ? 0 : 0.3,
                ease: EASE,
              }}
              aria-hidden="true"
            >
              <ChevronDown size={15} strokeWidth={1.8} />
            </motion.div>
          </motion.button>
        </figcaption>

        <div id={informationId}>
          <AnimatePresence initial={false}>
            {infoOpen && (
              <motion.div
                initial={
                  reduced
                    ? false
                    : { height: 0, opacity: 0 }
                }
                animate={{
                  height: "auto",
                  opacity: 1,
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                }}
                transition={{
                  duration: reduced ? 0 : 0.45,
                  ease: EASE,
                }}
                className="overflow-hidden"
              >
                <div className="border-t border-brand-border">
                  <DeviceInformation device={device} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </figure>

      <details className="group overflow-hidden rounded-2xl border border-brand-border bg-brand-primary text-white">
        <summary className="flex cursor-pointer list-none items-center gap-4 p-4 sm:p-5 [&::-webkit-details-marker]:hidden">
          <PlayCircle
            size={32}
            className="shrink-0 text-[#D7B99E]"
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <div className="flex-1">
            <p className="font-bold">
              شاهد التقنية أثناء العمل
            </p>

            <p className="mt-1 text-xs text-brand-border">
              فيديو توضيحي
            </p>
          </div>

          <ArrowLeft
            size={19}
            className="transition-transform duration-300 group-open:-rotate-90"
            aria-hidden="true"
          />
        </summary>

        <VideoPanel
          device={device}
          failed={videoFailed}
          onError={() => setVideoFailed(true)}
        />
      </details>
    </div>
  );
}

export default function Technology() {
  const [active, setActive] = useState(0);

  const reduced = Boolean(useReducedMotion());

  const device = devices[active];

  const move = (step) => {
    setActive(
      (current) =>
        (current + step + devices.length) % devices.length
    );
  };

  return (
    <section
      id="technology"
      dir="rtl"
      aria-labelledby="technology-heading"
      className="relative isolate scroll-mt-28 overflow-hidden bg-brand-surface px-5 py-16 text-brand-primary sm:px-10 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-48 h-[480px] w-[480px] rounded-full border border-brand-accent/15"
      />

      <div className="relative mx-auto max-w-7xl">
<motion.header
  initial={reduced ? false : { opacity: 0, y: 24 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{
    duration: reduced ? 0 : 0.7,
    ease: EASE,
  }}
  className="mb-10 text-center lg:mb-16"
>
  <p className="mb-4 text-lg font-bold text-brand-accent-dark sm:text-xl">
    التكنولوجيا في عيادتنا
  </p>

  <h2
    id="technology-heading"
    className="mx-auto max-w-[850px] text-[clamp(1.3rem,3vw,2.25rem)] font-bold leading-[1.65] text-brand-primary"
  ><small aria-hidden="true" dir="ltr" className="inline-block ml-3 align-middle text-sm font-bold tabular-nums text-brand-accent-dark sm:text-lg">06</small> 
    تقنيات حديثة تدعم دقّة التشخيص وجودة العناية
  </h2>

  <p className="mx-auto mt-4 max-w-[750px] text-[clamp(1rem,2.2vw,1.25rem)] font-normal leading-[1.95] text-brand-muted">
    نعتمد في عيادتنا على أجهزة متطورة تجعل علاجك أدق وأسرع وأكثر راحة.
  </p>
</motion.header>

        <div className="mx-auto max-w-5xl">
          <div
            role="group"
            aria-label="اختيار التقنية"
            className="mb-8 grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-4"
          >
            {devices.map(({ id, title, Icon }, index) => (
              <button
                key={id}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={`relative flex min-h-16 items-center gap-3 overflow-hidden rounded-2xl border px-4 py-3 text-right font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent-dark ${
                  active === index
                    ? "border-brand-primary bg-brand-primary text-white"
                    : "border-brand-border bg-brand-accent/5 hover:bg-brand-accent/10"
                }`}
              >
                <Icon
                  size={22}
                  className="shrink-0 text-brand-accent"
                  aria-hidden="true"
                />

                <p className="relative flex-1 text-sm sm:text-base">
                  {title}
                </p>

                {active === index && (
                  <motion.div
                    layoutId="technology-active"
                    transition={{
                      duration: reduced ? 0 : 0.3,
                    }}
                    className="absolute inset-x-4 bottom-0 h-[3px] rounded-full bg-[#D7B99E]"
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={device.id}
              initial={
                reduced
                  ? false
                  : { opacity: 0, y: 16 }
              }
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: reduced ? 0 : -10,
              }}
              transition={{
                duration: reduced ? 0 : 0.3,
                ease: EASE,
              }}
            >
              <DeviceMedia
                device={device}
                reduced={reduced}
              />
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between gap-3 border-t border-brand-border pt-5">
            <button
              type="button"
              onClick={() => move(-1)}
              className="flex min-h-12 items-center gap-2 rounded-full border border-brand-accent/50 px-4 text-sm font-semibold transition-colors hover:bg-brand-accent/10 sm:text-base"
            >
              <ArrowRight size={18} />
              السابق
            </button>

            <div
              dir="ltr"
              className="text-sm font-semibold tabular-nums text-brand-accent-dark"
            >
              {String(active + 1).padStart(2, "0")}
              {" / "}
              {String(devices.length).padStart(2, "0")}
            </div>

            <button
              type="button"
              onClick={() => move(1)}
              className="flex min-h-12 items-center gap-2 rounded-full bg-brand-primary px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-primary-hover sm:text-base"
            >
              التالي
              <ArrowLeft size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}