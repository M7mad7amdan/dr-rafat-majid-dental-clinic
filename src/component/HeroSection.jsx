import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpLeft, CalendarDays } from "lucide-react";

const CLINIC_IMAGE = "/Photos/HeroImg/ClinicImg.jpeg";

const DOCTOR_IMAGE =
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
        className="relative isolate overflow-hidden bg-brand-surface"
      >
        <div className="relative isolate overflow-hidden bg-[#0F2C48]">
          <motion.img
            src={CLINIC_IMAGE}
            alt="عيادات الدكتور رأفت ماجد لطب وتجميل وزراعة الأسنان"
            initial={
              reducedMotion
                ? false
                : { opacity: 0, scale: 1.045 }
            }
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: reducedMotion ? 0 : 1.6,
              ease: EASE,
            }}
            fetchPriority="high"
            draggable={false}
            className="pointer-events-none absolute inset-0 -z-30 h-full w-full select-none object-cover object-[48%_center] lg:object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-20 bg-black/25"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.40)_35%,rgba(0,0,0,0.15)_68%,rgba(0,0,0,0.05)_100%)] lg:bg-[linear-gradient(270deg,rgba(0,0,0,0.65)_0%,rgba(0,0,0,0.48)_32%,rgba(0,0,0,0.16)_65%,rgba(0,0,0,0.03)_100%)]"
          />

          <div className="relative mx-auto grid w-full max-w-[1600px] grid-cols-1 items-center lg:min-h-[650px] lg:grid-cols-[1.05fr_0.95fr] xl:min-h-[750px]">
            <div className="relative z-20 mx-auto w-full max-w-[750px] px-6 pb-6 pt-12 text-center sm:px-10 sm:pt-16 lg:mx-0 lg:px-0 lg:py-20 lg:pr-16 lg:text-right xl:pr-24">
              <motion.div
                {...entrance(0.1, 15)}
                className="mb-5 flex flex-col items-center gap-1.5 lg:mb-7 lg:items-start"
              >
                <p className="text-lg font-bold leading-relaxed text-[#F1EADA] sm:text-xl lg:text-2xl">
                  عيادات د. رأفت ماجد
                </p>

                <p className="text-sm font-medium text-[#F1EADA]/90 sm:text-base lg:text-lg">
                  طب وتجميل وزراعة الأسنان
                </p>

                <motion.div
                  aria-hidden="true"
                  initial={
                    reducedMotion
                      ? false
                      : { scaleX: 0 }
                  }
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.8,
                    delay: reducedMotion ? 0 : 0.2,
                    ease: EASE,
                  }}
                  className="mt-3 h-[2px] w-14 rounded-full bg-[#D7B99E] lg:origin-right lg:w-20"
                />
              </motion.div>

              <motion.h1
                {...entrance(0.2, 30)}
                id="clinic-hero-title"
                className="text-[clamp(2rem,8vw,3.8rem)] font-bold leading-[1.4] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.25)] lg:text-[clamp(3rem,4.5vw,5rem)]"
              >
                دقّة تستحق ثقتك
              </motion.h1>

              <motion.p
                {...entrance(0.35)}
                className="mx-auto mt-4 max-w-[550px] text-[15px] font-medium leading-[1.95] text-[#F1EADA] sm:mt-5 sm:text-lg lg:mx-0 lg:mt-6 lg:text-xl lg:leading-[2.05]"
              >
                عناية متكاملة بأسنانك في بيئة مريحة،
                تجمع بين الخبرة السريرية والتقنيات
                الحديثة والاهتمام بكل التفاصيل.
              </motion.p>

              <motion.div
                {...entrance(0.45)}
                className="mx-auto mt-6 flex w-full max-w-[340px] flex-col gap-3 sm:max-w-[520px] sm:flex-row sm:justify-center lg:mx-0 lg:mt-9 lg:justify-start"
              >
                <motion.a
                  href="#contact"
                  whileHover={
                    reducedMotion
                      ? undefined
                      : { y: -4 }
                  }
                  whileTap={
                    reducedMotion
                      ? undefined
                      : { scale: 0.97 }
                  }
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 rounded-full border border-[#A37E63] bg-[#A37E63] px-6 text-sm font-bold text-[#081D32] shadow-[0_8px_25px_rgba(0,0,0,0.15)] transition-colors duration-300 hover:border-[#DCD0BE] hover:bg-[#DCD0BE] sm:min-h-[54px] sm:text-base lg:flex-none lg:px-8"
                >
                  <CalendarDays
                    size={19}
                    aria-hidden="true"
                  />

                  احجز موعدك
                </motion.a>

                <motion.a
                  href="#results"
                  whileHover={
                    reducedMotion
                      ? undefined
                      : { y: -4 }
                  }
                  whileTap={
                    reducedMotion
                      ? undefined
                      : { scale: 0.97 }
                  }
                  className="group inline-flex min-h-[48px] flex-1 items-center justify-center gap-2.5 rounded-full border border-[#F1EADA]/80 bg-white/5 px-6 text-sm font-bold text-white backdrop-blur-sm transition-colors duration-300 hover:bg-[#F1EADA] hover:text-[#0F2C48] sm:min-h-[54px] sm:text-base lg:flex-none lg:px-8"
                >
                  شاهد حالاتنا

                  <ArrowUpLeft
                    size={19}
                    aria-hidden="true"
                    className="transition-transform duration-300 motion-safe:group-hover:-translate-x-1 motion-safe:group-hover:-translate-y-1"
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
                      y: 40,
                      scale: 0.98,
                    }
              }
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              transition={{
                duration: reducedMotion ? 0 : 1.15,
                delay: reducedMotion ? 0 : 0.3,
                ease: EASE,
              }}
              className="relative z-10 flex h-[clamp(290px,85vw,460px)] w-full items-end justify-center self-end sm:h-[500px] lg:h-[620px] lg:justify-center xl:h-[710px]"
            >
              <motion.img
                src={DOCTOR_IMAGE}
                alt="الدكتور رأفت ماجد"
                fetchPriority="high"
                draggable={false}
                className="pointer-events-none relative z-10 block h-full w-full max-w-[95%] select-none object-contain object-bottom drop-shadow-[0_10px_30px_rgba(0,0,0,0.16)] sm:max-w-[85%] lg:max-w-full"
              />
            </motion.div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative h-3 w-full bg-brand-surface sm:h-4"
        >
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-brand-accent/60 to-transparent" />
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