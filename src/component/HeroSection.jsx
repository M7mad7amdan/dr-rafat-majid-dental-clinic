import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpLeft, CalendarDays } from "lucide-react";

const CLINIC_DESKTOP = "/Photos/HeroImg/ClinicImg.jpeg";
const CLINIC_MOBILE = "/Photos/HeroImg/Clinic2.jpeg";
const DOCTOR_IMAGE = "/Photos/HeroImg/DoctorImg.png";

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reducedMotion = Boolean(useReducedMotion());

  const entrance = (delay = 0, distance = 25) => ({
    initial: reducedMotion
      ? false
      : { opacity: 0, y: distance },
    animate: {
      opacity: 1,
      y: 0,
    },
    transition: {
      duration: reducedMotion ? 0 : 0.9,
      delay: reducedMotion ? 0 : delay,
      ease: EASE,
    },
  });

  const reveal = (delay = 0) => ({
    initial: reducedMotion
      ? false
      : { opacity: 0, y: 30 },
    whileInView: {
      opacity: 1,
      y: 0,
    },
    viewport: {
      once: true,
      amount: 0.15,
    },
    transition: {
      duration: reducedMotion ? 0 : 0.85,
      delay: reducedMotion ? 0 : delay,
      ease: EASE,
    },
  });

  return (
    <>
      <section
        id="home"
        dir="rtl"
        aria-labelledby="clinic-hero-title"
        className="relative isolate overflow-hidden bg-brand-surface"
      >
        <div className="relative isolate overflow-hidden bg-[#0F2C48]">
          <motion.div
            initial={
              reducedMotion ? false : { opacity: 0 }
            }
            animate={{ opacity: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 0.85,
              ease: EASE,
            }}
            className="pointer-events-none absolute inset-0 -z-30"
          >
            <picture>
              <source
                media="(min-width: 768px), (orientation: landscape)"
                srcSet={CLINIC_DESKTOP}
              />

              <img
                src={CLINIC_MOBILE}
                alt="عيادات الدكتور رأفت ماجد لطب وتجميل وزراعة الأسنان"
                fetchPriority="high"
                draggable={false}
                className="absolute inset-0 h-full w-full select-none object-cover object-top brightness-[1.04] contrast-[1.02] md:object-center"
              />
            </picture>
          </motion.div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 bg-black/10"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(8,25,40,0.78)_0%,rgba(8,25,40,0.65)_25%,rgba(8,25,40,0.40)_48%,rgba(8,25,40,0.10)_72%,transparent_100%)] md:bg-[linear-gradient(270deg,rgba(8,25,40,0.88)_0%,rgba(8,25,40,0.76)_23%,rgba(8,25,40,0.48)_43%,rgba(8,25,40,0.08)_68%,transparent_100%)]"
          />

          <div className="relative mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center md:h-[570px] md:grid-cols-[1.05fr_0.95fr] lg:h-[650px] xl:h-[750px]">
            <div className="relative z-20 order-1 mx-auto w-full max-w-[760px] px-6 pb-2 pt-10 text-center sm:px-10 sm:pt-14 md:mx-0 md:px-0 md:py-16 md:pr-10 md:text-right lg:pr-16 xl:pr-24">
              <motion.div
                {...entrance(0.35, 15)}
                className="mb-5 flex flex-col items-center gap-3 md:mb-6 md:items-start"
              >
                <p className="inline-flex items-center justify-center rounded-full border border-[#D7B99E]/50 bg-[#A37E63]/95 px-5 py-2 text-sm font-bold text-white shadow-[0_5px_20px_rgba(0,0,0,0.08)] sm:text-base lg:px-7 lg:text-lg">
                  عيادات د. رأفت ماجد
                </p>

                <div className="flex items-center justify-center gap-3 md:justify-start">
                  <div
                    aria-hidden="true"
                    className="h-px w-7 bg-[#D7B99E] sm:w-10"
                  />

                  <p className="text-sm font-medium leading-7 text-[#F1EADA] sm:text-base lg:text-lg">
                    طب وتجميل وزراعة الأسنان
                  </p>

                  <div
                    aria-hidden="true"
                    className="h-px w-7 bg-[#D7B99E] sm:w-10 md:hidden"
                  />
                </div>
              </motion.div>

              <motion.h1
                {...entrance(0.5, 25)}
                id="clinic-hero-title"
                className="text-[clamp(2.05rem,7.8vw,3.5rem)] font-bold leading-[1.45] tracking-tight text-white drop-shadow-[0_3px_18px_rgba(0,0,0,0.25)] md:text-[clamp(2.5rem,4.2vw,4.8rem)]"
              >
                <strong className="font-bold text-[#D7B99E]">
                  دقّة
                </strong>{" "}
                تستحق ثقتك
              </motion.h1>

              <motion.p
                {...entrance(0.65, 20)}
                className="mx-auto mt-4 max-w-[550px] text-[15px] font-medium leading-[2] text-[#F1EADA]/95 sm:text-lg md:mx-0 md:mt-5 lg:text-xl lg:leading-[2.1]"
              >
                عناية متكاملة بأسنانك في بيئة مريحة،
                تجمع بين الخبرة السريرية والتقنيات
                الحديثة والاهتمام بكل التفاصيل.
              </motion.p>

              <motion.div
                {...entrance(0.8, 20)}
                className="mx-auto mt-7 flex w-full max-w-[380px] flex-col gap-3 md:mx-0 md:max-w-none md:flex-row md:flex-wrap md:justify-start lg:mt-9 lg:gap-4"
              >
                <motion.a
                  href="#contact"
                  whileHover={
                    reducedMotion ? undefined : { y: -3 }
                  }
                  whileTap={
                    reducedMotion
                      ? undefined
                      : { scale: 0.97 }
                  }
                  className="group relative inline-flex min-h-[52px] items-center justify-center gap-3 overflow-hidden rounded-full border border-[#D7B99E]/60 bg-gradient-to-l from-[#A37E63] to-[#B99476] px-7 text-sm font-bold text-white shadow-[0_8px_30px_rgba(0,0,0,0.15)] transition-colors duration-300 hover:from-[#B99476] hover:to-[#A37E63] sm:text-base lg:min-h-[56px] lg:px-9"
                >
                  <CalendarDays
                    size={20}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="shrink-0"
                  />

                  احجز موعدك
                </motion.a>

                <motion.a
                  href="#results"
                  whileHover={
                    reducedMotion ? undefined : { y: -3 }
                  }
                  whileTap={
                    reducedMotion
                      ? undefined
                      : { scale: 0.97 }
                  }
                  className="group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full border border-[#D7B99E] bg-white/5 px-7 text-sm font-bold text-white backdrop-blur-sm transition-colors duration-300 hover:bg-[#F1EADA] hover:text-[#0F2C48] sm:text-base lg:min-h-[56px] lg:px-9"
                >
                  شاهد حالاتنا

                  <ArrowUpLeft
                    size={20}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-x-1 motion-safe:group-hover:-translate-y-1"
                  />
                </motion.a>
              </motion.div>
            </div>

            <motion.div
              initial={
                reducedMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 35,
                    }
              }
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: reducedMotion ? 0 : 1.15,
                delay: reducedMotion ? 0 : 0.45,
                ease: EASE,
              }}
              className="relative z-10 order-2 flex h-[clamp(350px,100vw,500px)] w-full items-end justify-center self-end pt-2 md:h-full md:min-h-0 md:pt-0"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1/2 h-[85%] w-[85%] -translate-x-1/2 rounded-full bg-[#F1EADA]/10 blur-[65px]"
              />

              <img
                src={DOCTOR_IMAGE}
                alt="الدكتور رأفت ماجد"
                fetchPriority="high"
                decoding="async"
                draggable={false}
                className="pointer-events-none relative z-10 block h-full w-full max-w-[96%] select-none object-contain object-bottom drop-shadow-[0_8px_22px_rgba(0,0,0,0.18)] sm:max-w-[85%] md:max-w-full md:origin-bottom md:scale-[1.07]"
              />
            </motion.div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative h-3 w-full bg-brand-surface sm:h-4"
        >
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-brand-accent/70 to-transparent" />
        </div>
      </section>

      <section
        id="vision"
        dir="rtl"
        aria-labelledby="clinic-vision-title"
        className="relative overflow-hidden border-y border-brand-border bg-brand-surface px-6 py-16 text-brand-primary sm:px-10 sm:py-20 lg:px-16 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-40 h-[400px] w-[400px] rounded-full border border-brand-accent/15"
        />

        <div className="relative mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <motion.div
            {...reveal()}
            className="lg:border-l lg:border-brand-accent/30 lg:pl-10"
          >
            <p className="mb-4 text-sm font-bold text-brand-accent-dark sm:text-base">
              تعرّف على رؤيتنا
            </p>

            <h2
              id="clinic-vision-title"
              className="text-4xl font-bold leading-[1.4] sm:text-5xl lg:text-6xl"
            >
              رؤيتنا
            </h2>

            <motion.div
              initial={
                reducedMotion
                  ? false
                  : { scaleX: 0 }
              }
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: reducedMotion ? 0 : 0.9,
                ease: EASE,
              }}
              aria-hidden="true"
              className="mt-6 h-[3px] w-20 origin-right rounded-full bg-brand-accent"
            />

            <p className="mt-6 max-w-sm text-xl font-semibold leading-9 text-brand-accent-dark sm:text-2xl">
              دقّة تستحق ثقتك.
            </p>
          </motion.div>

          <motion.div
            {...reveal(0.15)}
            className="space-y-6 text-[16px] font-medium leading-[2.15] text-brand-muted sm:text-lg lg:text-[19px]"
          >
            <p>
              عيادات الدكتور رأفت ماجد تجمع بين العلم
              والخبرة السريرية وتقنيات طبّ الأسنان الرقمي
              الحديثة. نبدأ بالاستماع إليك لنفهم ما يزعجك
              وما تتمنّى الوصول إليه. وبعد فحص شامل
              وتشخيص دقيق، نشرح لك ما نراه ونناقش معك
              الخيارات، لنرسم معًا خطة علاج تراعي تفاصيل
              حالتك وأولوياتك، وتحافظ على أسنانك الطبيعية
              كلّما أمكن.
            </p>

            <p>
              وراحتك تبدأ من لحظة حجز موعدك. نهتمّ بوقتك،
              وبدفء الاستقبال، وبأجواء العيادة حتى
              رائحتها. وأثناء العلاج، نوضّح لك كل خطوة
              ونختار التقنيات المناسبة لتخفيف الألم
              والقلق. هكذا نكسب ثقتك، حين تعرف لماذا
              نوصي بعلاجك، وتشارك في قراره، وتلمس أثر
              هذه العناية في كل زيارة.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}