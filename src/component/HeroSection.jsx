
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpLeft,
  CalendarDays,
  MapPin,
} from "lucide-react";

const CLINIC_IMAGE = "/Photos/HeroImg/ClinicImg.jpeg";
const DOCTOR_IMAGE = "/Photos/HeroImg/DoctorImg.JPEG";
const DOCTOR_TRANSPARENT =
  "/Photos/HeroImg/DoctorWithOutBackgroundImg.png";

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
        className="relative isolate overflow-hidden bg-[#FAF8F3] text-[#0E2B49]"
      >
        <div className="relative isolate overflow-hidden">

          <div className="absolute inset-0 -z-10 hidden overflow-hidden lg:block">
            <motion.img
              src={CLINIC_IMAGE}
              alt=""
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, scale: 1.035 }
              }
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: reducedMotion ? 0 : 1.6,
                ease: EASE,
              }}
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />

            <div className="absolute inset-0 bg-[linear-gradient(270deg,#FAF8F3_0%,rgba(250,248,243,0.96)_22%,rgba(250,248,243,0.85)_42%,rgba(250,248,243,0.25)_75%,rgba(250,248,243,0.12)_100%)]" />

            <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F3]/80 via-transparent to-transparent" />
          </div>

          <div className="relative h-[clamp(300px,92vw,500px)] w-full isolate overflow-hidden bg-[#E2D5C3] lg:hidden">
            <div className="absolute inset-0 overflow-hidden">
              <img
                src={CLINIC_IMAGE}
                alt=""
                aria-hidden="true"
                className="h-full w-full scale-110 object-cover blur-xl opacity-60"
              />

              <motion.img
                src={CLINIC_IMAGE}
                alt="عيادات الدكتور رأفت ماجد"
                initial={
                  reducedMotion
                    ? false
                    : { opacity: 0 }
                }
                animate={{ opacity: 1 }}
                transition={{
                  duration: reducedMotion ? 0 : 1,
                }}
                fetchPriority="high"
                className="absolute inset-0 h-full w-full object-contain object-top"
              />

              <div className="absolute inset-0 bg-[#F1EADA]/5" />

              <div className="absolute inset-0 bg-gradient-to-t from-[#FAF8F3]/80 via-transparent to-transparent" />
            </div>

            <motion.div
              initial={
                reducedMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 25,
                      scale: 0.97,
                    }
              }
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                duration: reducedMotion ? 0 : 1.1,
                delay: reducedMotion ? 0 : 0.15,
                ease: EASE,
              }}
              className="absolute inset-x-0 bottom-0 z-10 flex h-[87%] items-end justify-center"
            >
              <img
                src={DOCTOR_TRANSPARENT}
                alt="الدكتور رأفت ماجد"
                fetchPriority="high"
                className="h-full w-auto max-w-[82%] object-contain object-bottom"
              />
            </motion.div>

            <svg
              viewBox="0 0 500 100"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-20 h-[65px] w-full"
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
                fill="#FAF8F3"
              />
            </svg>
          </div>

          <div className="relative z-10 mx-auto grid max-w-[1600px] items-center gap-10 px-6 pb-12 pt-3 sm:px-10 sm:pb-16 lg:min-h-[680px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:px-16 lg:py-16 xl:min-h-[740px] xl:gap-20 xl:px-24">

            <div className="relative mx-auto w-full max-w-[650px] text-right lg:mx-0">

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
                  className="h-12 w-[3px] shrink-0 origin-top rounded-full bg-[#A37E63]"
                />

                <div>
                  <p className="text-[17px] font-bold leading-7 text-[#0E2B49] sm:text-xl lg:text-2xl">
                    عيادات د. رأفت ماجد
                  </p>

                  <p className="text-sm font-medium text-[#89634A] sm:text-base">
                    طب وتجميل الأسنان
                  </p>
                </div>
              </motion.div>

              <motion.h1
                {...entrance(0.2, 30)}
                id="clinic-hero-title"
                className="text-[clamp(2rem,8.4vw,3.3rem)] font-bold leading-[1.35] tracking-tight text-[#0E2B49] lg:text-[clamp(3rem,4.5vw,5.2rem)]"
              >
                دقّة تستحق ثقتك
              </motion.h1>

              <motion.svg
                viewBox="0 0 380 35"
                fill="none"
                aria-hidden="true"
                className="mt-1 h-5 w-[48%] max-w-[350px] text-[#A37E63] sm:h-7"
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
                className="mt-5 max-w-[580px] text-[16px] font-medium leading-[1.95] text-[#52616C] sm:text-lg lg:mt-6 lg:text-xl lg:leading-[2.05]"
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
                  className="group relative inline-flex min-h-[52px] items-center justify-center gap-2 overflow-hidden rounded-full border border-[#0E2B49] bg-[#0E2B49] px-3 text-[clamp(12px,3.6vw,16px)] font-bold text-[#FAF8F3] shadow-[0_10px_30px_rgba(14,43,73,0.18)] transition-colors duration-300 hover:bg-[#244660] sm:min-h-[60px] sm:px-8 sm:text-lg"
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
                  className="group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border border-[#A37E63]/60 bg-[#FAF8F3]/85 px-3 text-[clamp(12px,3.6vw,16px)] font-bold text-[#0E2B49] backdrop-blur-md transition-colors duration-300 hover:border-[#A37E63] hover:bg-[#F1EADA] sm:min-h-[60px] sm:px-8 sm:text-lg"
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
                className="mt-7 flex items-center gap-2.5 border-t border-[#A37E63]/25 pt-5 text-sm font-semibold text-[#52616C] lg:mt-10 lg:text-base"
              >
                <MapPin
                  size={19}
                  strokeWidth={1.8}
                  aria-hidden="true"
                  className="text-[#A37E63]"
                />

                <p>رام الله، فلسطين</p>
              </motion.div>
            </div>

            <motion.div
              initial={
                reducedMotion
                  ? false
                  : {
                      opacity: 0,
                      x: -35,
                      scale: 0.97,
                    }
              }
              animate={{
                opacity: 1,
                x: 0,
                scale: 1,
              }}
              transition={{
                duration: reducedMotion ? 0 : 1.15,
                delay: reducedMotion ? 0 : 0.2,
                ease: EASE,
              }}
              className="relative mx-auto hidden w-full max-w-[480px] lg:block"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-t-[220px] rounded-b-[38px] border border-[#A37E63]/60"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-5 -left-5 h-32 w-32 rounded-bl-[45px] border-b-2 border-l-2 border-[#A37E63]/70"
              />

              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-6 top-24 h-32 w-32 rounded-full bg-[#A37E63]/20 blur-3xl"
              />

              <div className="group relative aspect-[4/5] overflow-hidden rounded-t-[220px] rounded-b-[28px] border-[5px] border-[#FAF8F3] bg-[#E2D5C3] shadow-[0_25px_70px_rgba(14,43,73,0.18)]">
                <img
                  src={DOCTOR_IMAGE}
                  alt="الدكتور رأفت ماجد"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-[50%_30%] transition-transform duration-700 motion-safe:group-hover:scale-[1.035]"
                />

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E2B49]/15 via-transparent to-transparent" />
              </div>

              <div className="absolute -bottom-4 left-1/2 h-[3px] w-16 -translate-x-1/2 rounded-full bg-[#A37E63]" />
            </motion.div>
          </div>
        </div>
      </section>

      <section
        id="vision"
        dir="rtl"
        aria-labelledby="clinic-vision-title"
        className="relative overflow-hidden border-y border-[#E2D5C3] bg-[#F1EADA] px-6 py-16 text-[#0E2B49] sm:px-10 sm:py-20 lg:px-16 lg:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-40 -top-40 h-[400px] w-[400px] rounded-full border border-[#A37E63]/15"
        />

        <div className="relative mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <motion.div
            {...reveal()}
            className="lg:border-l lg:border-[#A37E63]/30 lg:pl-10"
          >
            <p className="mb-4 text-sm font-bold text-[#89634A] sm:text-base">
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
              className="mt-6 h-[3px] w-20 origin-right rounded-full bg-[#A37E63]"
            />

            <p className="mt-6 max-w-sm text-xl font-semibold leading-9 text-[#89634A] sm:text-2xl">
              دقّة تستحق ثقتك.
            </p>
          </motion.div>

          <motion.div
            {...reveal(0.15)}
            className="space-y-6 text-[16px] font-medium leading-[2.15] text-[#52616C] sm:text-lg lg:text-[19px]"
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
