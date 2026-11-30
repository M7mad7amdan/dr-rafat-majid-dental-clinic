import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpLeft,
  CalendarDays,
  MapPin,
} from "lucide-react";

const CLINIC_IMAGE = "/Photos/HeroImg/ClinicImg.jpeg";

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reducedMotion = Boolean(useReducedMotion());

  const entrance = (delay = 0, distance = 25) => ({
    initial: reducedMotion
      ? false
      : { opacity: 0, y: distance },
    animate: { opacity: 1, y: 0 },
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
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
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
        className="relative isolate overflow-hidden bg-brand-surface text-brand-primary"
      >
        <div className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10 hidden overflow-hidden lg:block">
            <motion.img
              src={CLINIC_IMAGE}
              alt=""
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, scale: 1.045 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: reducedMotion ? 0 : 1.6,
                ease: EASE,
              }}
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-[linear-gradient(270deg,#F1EADA_0%,rgba(241,234,218,0.98)_20%,rgba(241,234,218,0.88)_37%,rgba(241,234,218,0.38)_58%,rgba(241,234,218,0.04)_85%)]" />

            <div className="absolute inset-0 bg-gradient-to-t from-brand-surface/60 via-transparent to-transparent" />
          </div>

          <div className="relative isolate h-[clamp(240px,65vw,450px)] w-full overflow-hidden bg-brand-surface lg:hidden">
            <motion.img
              src={CLINIC_IMAGE}
              alt="عيادات الدكتور رأفت ماجد لطب وتجميل وزراعة الأسنان"
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, scale: 1.045 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: reducedMotion ? 0 : 1.2,
                ease: EASE,
              }}
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-brand-surface/45 via-transparent to-transparent" />

            <svg
              viewBox="0 0 500 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-20 h-[45px] w-full sm:h-[65px]"
            >
              <path
                d="M0 36 C145 95 325 85 500 8 L500 100 L0 100 Z"
                fill="#F1EADA"
                fillOpacity="0.55"
                stroke="#FFFFFF"
                strokeOpacity="0.6"
              />

              <path
                d="M0 53 C155 106 340 95 500 25 L500 100 L0 100 Z"
                fill="#F1EADA"
              />
            </svg>
          </div>

          <div className="relative z-10 mx-auto flex max-w-[1600px] items-center px-6 pb-12 pt-5 sm:px-10 sm:pb-16 lg:min-h-[650px] lg:px-16 lg:py-20 xl:min-h-[720px] xl:px-24">
            <div className="relative w-full max-w-[680px] text-right">
              <motion.div
                {...entrance(0.1, 15)}
                className="mb-5 flex items-center gap-3 lg:mb-7"
              >
                <motion.div
                  initial={
                    reducedMotion
                      ? false
                      : { scaleY: 0 }
                  }
                  animate={{ scaleY: 1 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.7,
                    delay: reducedMotion ? 0 : 0.2,
                  }}
                  aria-hidden="true"
                  className="h-12 w-[3px] shrink-0 origin-top rounded-full bg-brand-accent sm:h-14"
                />

                <div>
                  <p className="text-[17px] font-bold leading-7 text-brand-primary sm:text-xl lg:text-2xl">
                    عيادات د. رأفت ماجد
                  </p>

                  <p className="mt-1 text-sm font-medium text-brand-accent-dark sm:text-base lg:text-lg">
                    طب وتجميل وزراعة الأسنان
                  </p>
                </div>
              </motion.div>

              <motion.h1
                {...entrance(0.2, 30)}
                id="clinic-hero-title"
                className="text-[clamp(2rem,8.4vw,3.3rem)] font-bold leading-[1.35] tracking-tight text-brand-primary lg:text-[clamp(3rem,4.5vw,5.2rem)]"
              >
                دقّة تستحق ثقتك
              </motion.h1>

              <motion.svg
                viewBox="0 0 380 35"
                fill="none"
                aria-hidden="true"
                className="mt-1 h-5 w-[48%] max-w-[350px] text-brand-accent sm:h-7"
              >
                <motion.path
                  d="M8 27 C104 3 277 3 372 27"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  initial={
                    reducedMotion
                      ? false
                      : { pathLength: 0, opacity: 0 }
                  }
                  animate={{
                    pathLength: 1,
                    opacity: 1,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 1.3,
                    delay: reducedMotion ? 0 : 0.4,
                    ease: EASE,
                  }}
                />
              </motion.svg>

              <motion.p
                {...entrance(0.35)}
                className="mt-5 max-w-[580px] text-[16px] font-medium leading-[1.95] text-brand-muted sm:text-lg lg:mt-6 lg:text-xl lg:leading-[2.05]"
              >
                عناية متكاملة بأسنانك في بيئة مريحة،
                تجمع بين الخبرة السريرية والتقنيات
                الحديثة والاهتمام بكل التفاصيل.
              </motion.p>

              <motion.div
                {...entrance(0.45)}
                className="mt-7 grid grid-cols-2 gap-3 min-[480px]:flex min-[480px]:flex-wrap sm:gap-4 lg:mt-9"
              >
                <motion.a
                  href="#contact"
                  whileHover={
                    reducedMotion ? undefined : { y: -4 }
                  }
                  whileTap={
                    reducedMotion
                      ? undefined
                      : { scale: 0.97 }
                  }
                  className="group relative inline-flex min-h-[52px] items-center justify-center gap-2 overflow-hidden rounded-full border border-brand-primary bg-brand-primary px-3 text-[clamp(12px,3.6vw,16px)] font-bold text-white shadow-[0_10px_30px_rgba(15,44,72,0.18)] transition-colors duration-300 hover:bg-brand-primary-hover sm:min-h-[60px] sm:px-8 sm:text-lg"
                >
                  <CalendarDays
                    size={19}
                    className="shrink-0"
                    aria-hidden="true"
                  />

                  احجز موعدك
                </motion.a>

                <motion.a
                  href="#results"
                  whileHover={
                    reducedMotion ? undefined : { y: -4 }
                  }
                  whileTap={
                    reducedMotion
                      ? undefined
                      : { scale: 0.97 }
                  }
                  className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-brand-accent/60 bg-brand-surface/85 px-3 text-[clamp(12px,3.6vw,16px)] font-bold text-brand-primary backdrop-blur-md transition-colors duration-300 hover:border-brand-accent hover:bg-brand-accent/10 sm:min-h-[60px] sm:px-8 sm:text-lg"
                >
                  شاهد حالاتنا

                  <ArrowUpLeft
                    size={19}
                    aria-hidden="true"
                    className="shrink-0 transition-transform duration-300 motion-safe:group-hover:-translate-x-1 motion-safe:group-hover:-translate-y-1"
                  />
                </motion.a>
              </motion.div>

              <motion.div
                {...entrance(0.55)}
                className="mt-7 flex items-center gap-2.5 border-t border-brand-accent/25 pt-5 text-sm font-semibold text-brand-muted lg:mt-10 lg:text-base"
              >
                <MapPin
                  size={19}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="text-brand-accent"
                />

                <p>رام الله، فلسطين</p>
              </motion.div>
            </div>
          </div>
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