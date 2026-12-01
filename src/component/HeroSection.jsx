import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, CalendarDays } from "lucide-react";

const CLINIC_DESKTOP_IMAGE = "/Photos/HeroImg/ClinicImg.jpeg";
const CLINIC_MOBILE_IMAGE = "/Photos/HeroImg/Clinic2.jpeg";
const DOCTOR_IMAGE = "/Photos/HeroImg/DoctorImg.png";

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reducedMotion = Boolean(useReducedMotion());

  const entrance = (delay = 0, distance = 22) => ({
    initial: reducedMotion
      ? false
      : {
          opacity: 0,
          y: distance,
          filter: "blur(5px)",
        },
    animate: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
    },
    transition: {
      duration: reducedMotion ? 0 : 0.75,
      delay: reducedMotion ? 0 : delay,
      ease: EASE,
    },
  });

  const reveal = (delay = 0) => ({
    initial: reducedMotion
      ? false
      : {
          opacity: 0,
          y: 30,
        },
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
        className="relative isolate overflow-hidden bg-[#F7F1E8] text-[#2E2119]"
      >
        <div className="relative isolate overflow-hidden border-b border-[#E2D5C3]">
          <motion.div
            initial={
              reducedMotion ? false : { opacity: 0 }
            }
            animate={{ opacity: 1 }}
            transition={{
              duration: reducedMotion ? 0 : 0.8,
              ease: EASE,
            }}
            className="pointer-events-none absolute inset-0"
          >
            <picture>
              <source
                media="(min-width: 768px), (orientation: landscape)"
                srcSet={CLINIC_DESKTOP_IMAGE}
              />

              <img
                src={CLINIC_MOBILE_IMAGE}
                alt="عيادات الدكتور رأفت ماجد"
                className="absolute inset-0 h-full w-full select-none object-cover object-center"
                loading="eager"
                fetchPriority="high"
                draggable={false}
              />
            </picture>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#F7F1E8]/64 lg:bg-[linear-gradient(270deg,rgba(247,241,232,0.78)_0%,rgba(247,241,232,0.62)_28%,rgba(247,241,232,0.34)_58%,rgba(247,241,232,0.18)_100%)]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 backdrop-blur-[1.6px] lg:backdrop-blur-[1px]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F7F1E8]/50 to-transparent"
            />
          </motion.div>

          <div className="relative mx-auto w-full max-w-[1500px] px-5 pt-8 sm:px-8 sm:pt-10 lg:px-12 lg:pt-0 xl:px-20">
            <div className="grid grid-cols-1 items-center gap-0 lg:min-h-[640px] lg:grid-cols-[0.95fr_1.05fr] lg:gap-10 xl:min-h-[730px] xl:gap-16">
              <div className="relative z-20 order-1 mx-auto w-full max-w-[570px] text-center lg:mx-0 lg:self-center lg:py-12 lg:text-right">
                <motion.div
                  {...entrance(0.75, 12)}
                  className="mx-auto mb-5 inline-flex items-center justify-center gap-2 rounded-full border border-[#D7C3AC] bg-[#FFF9F2]/85 px-4 py-2 shadow-[0_6px_18px_rgba(139,104,72,0.08)] lg:mx-0 lg:mb-7 lg:px-6 lg:py-2.5"
                >
                  <div
                    aria-hidden="true"
                    className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#8B6848]"
                  />

                  <p className="text-[12px] font-bold text-[#805B43] sm:text-sm lg:text-base">
                    عيادة طب وتجميل الأسنان
                  </p>
                </motion.div>

                <motion.h1
                  {...entrance(0.95, 24)}
                  id="clinic-hero-title"
                  className="font-black leading-[1.12] tracking-tight lg:leading-[1.18]"
                >
                  <strong className="block text-[clamp(2.4rem,10vw,3.7rem)] text-[#30271F] lg:text-[clamp(3.6rem,5vw,5.5rem)]">
                    ابتسامتك،
                  </strong>

                  <strong className="block text-[clamp(2.4rem,10vw,3.7rem)] text-[#805B43] lg:text-[clamp(3.6rem,5vw,5.5rem)]">
                    أولويتنا.
                  </strong>
                </motion.h1>

                <motion.p
                  {...entrance(1.15, 18)}
                  className="mx-auto mt-5 max-w-[330px] text-[15px] font-medium leading-[1.95] text-[#514940] sm:max-w-[390px] sm:text-base lg:mx-0 lg:mt-7 lg:max-w-[500px] lg:text-lg lg:leading-[2.1] xl:text-xl"
                >
                  أهلًا بك في عيادة د. رأفت ماجد، رعاية
                  متكاملة لأسنانك بأحدث التقنيات، وبيئة
                  مريحة تمنحك الثقة من أول زيارة.
                </motion.p>

                <div className="mx-auto mt-6 flex w-fit max-w-full flex-wrap items-center justify-center gap-3 lg:mx-0 lg:mt-8 lg:justify-start lg:gap-4">
                  <motion.a
                    {...entrance(1.35, 12)}
                    href="#contact"
                    whileHover={
                      reducedMotion
                        ? undefined
                        : { y: -3 }
                    }
                    whileTap={
                      reducedMotion
                        ? undefined
                        : { scale: 0.97 }
                    }
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#8A6B4B] px-4 text-[12px] font-bold text-white shadow-[0_7px_18px_rgba(76,49,28,0.26),0_2px_5px_rgba(76,49,28,0.12)] transition-[background-color,box-shadow] duration-300 hover:bg-[#75573A] hover:shadow-[0_10px_24px_rgba(76,49,28,0.32)] sm:min-h-[46px] sm:px-5 sm:text-sm lg:min-h-[50px] lg:px-7"
                  >
                    <CalendarDays
                      size={16}
                      aria-hidden="true"
                      className="shrink-0"
                    />

                    احجز موعدك الآن
                  </motion.a>

                  <motion.a
                    {...entrance(1.5, 12)}
                    href="#services"
                    whileHover={
                      reducedMotion
                        ? undefined
                        : { y: -3 }
                    }
                    whileTap={
                      reducedMotion
                        ? undefined
                        : { scale: 0.97 }
                    }
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#8A6B4B]/70 bg-[#FFFDF9]/88 px-4 text-[12px] font-bold text-[#75573A] shadow-[0_7px_18px_rgba(76,49,28,0.16),0_2px_5px_rgba(76,49,28,0.08)] backdrop-blur-sm transition-[background-color,color,box-shadow] duration-300 hover:bg-[#8A6B4B] hover:text-white hover:shadow-[0_10px_24px_rgba(76,49,28,0.24)] sm:min-h-[46px] sm:px-5 sm:text-sm lg:min-h-[50px] lg:px-7"
                  >
                    اكتشف خدماتنا

                    <ArrowLeft
                      size={15}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                  </motion.a>
                </div>
              </div>

              <div className="order-2 relative -mt-3 flex w-full items-end justify-center self-end lg:mt-0 lg:h-[640px] xl:h-[730px]">
                <motion.div
                  {...entrance(0.3, 30)}
                  className="relative mx-auto flex w-full max-w-[320px] items-end justify-center sm:max-w-[365px] lg:h-full lg:max-w-[540px] xl:max-w-[590px]"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-8 h-24 w-[72%] rounded-full bg-white/35 blur-3xl lg:bottom-10 lg:w-[60%]"
                  />

                  <img
                    src={DOCTOR_IMAGE}
                    alt="الدكتور رأفت ماجد"
                    className="pointer-events-none relative block w-full select-none object-contain object-bottom drop-shadow-[0_22px_36px_rgba(32,24,18,0.16)] [filter:drop-shadow(0_22px_32px_rgba(0,0,0,0.14))] saturate-[1.03] contrast-[1.02] brightness-[1.01] lg:h-full lg:origin-bottom lg:translate-y-[6px]"
                    loading="eager"
                    fetchPriority="high"
                    draggable={false}
                  />
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative h-[3px] w-full bg-[#F1EADA]"
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#A37E63]/60 to-transparent" />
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
                reducedMotion ? false : { scaleX: 0 }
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