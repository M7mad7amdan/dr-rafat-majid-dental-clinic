import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays } from "lucide-react";

const CLINIC_DESKTOP_IMAGE = "/Photos/HeroImg/ClinicImg.jpeg";
const CLINIC_MOBILE_IMAGE = "/Photos/HeroImg/Clinic2.jpeg";
const DOCTOR_IMAGE = "/Photos/HeroImg/DoctorImg.png";

const EASE = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reducedMotion = Boolean(useReducedMotion());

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
        className="relative isolate overflow-hidden bg-[#F7F1E8]"
      >
        <div className="relative isolate overflow-hidden border-b border-[#E2D5C3]">
          <div className="pointer-events-none absolute inset-0">
            <picture>
              <source
                media="(min-width: 768px), (orientation: landscape)"
                srcSet={CLINIC_DESKTOP_IMAGE}
              />

              <img
                src={CLINIC_MOBILE_IMAGE}
                alt="عيادات الدكتور رأفت ماجد"
                className="absolute inset-0 h-[calc(100%+60px)] w-full -translate-y-[60px] select-none object-cover object-center lg:h-full lg:translate-y-0"
                loading="eager"
                fetchPriority="high"
                draggable={false}
              />
            </picture>

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#F7F1E8]/8 lg:bg-[linear-gradient(270deg,rgba(247,241,232,0.25)_0%,rgba(247,241,232,0.18)_28%,rgba(247,241,232,0.08)_58%,rgba(247,241,232,0.03)_100%)]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 backdrop-blur-[0.15px] lg:backdrop-blur-[0.1px]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[linear-gradient(270deg,rgba(247,241,232,0.12)_0%,rgba(247,241,232,0.06)_35%,transparent_75%)] lg:hidden"
            />

            <div
              aria-hidden="true"
              className="absolute right-0 top-[34%] h-[52%] w-[66%] bg-[#F7F1E8]/70 backdrop-blur-[7px] [mask-image:radial-gradient(ellipse_at_70%_55%,black_20%,rgba(0,0,0,0.85)_40%,transparent_75%)] lg:top-[29%] lg:h-[64%] lg:w-[58%] lg:backdrop-blur-[9px]"
            />

            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[76%] w-[48%] bg-[#F7F1E8]/20 backdrop-blur-[5px] [mask-image:radial-gradient(ellipse_at_20%_65%,black_15%,rgba(0,0,0,0.8)_40%,transparent_78%)] lg:h-[85%] lg:w-[49%] lg:backdrop-blur-[6px]"
            />

            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F7F1E8]/25 to-transparent"
            />
          </div>

          <div className="relative mx-auto w-full max-w-[1600px]">
            <div className="relative min-h-[clamp(560px,160vw,780px)] overflow-hidden lg:grid lg:min-h-[720px] lg:grid-cols-[1fr_1fr] lg:items-center xl:min-h-[790px]">
              <div className="relative z-20 mr-0 ml-auto flex w-[58%] flex-col items-center px-3 pb-10 pt-[clamp(220px,calc(52vw+18px),315px)] text-center sm:px-6 lg:mr-0 lg:w-full lg:translate-y-[64px] lg:items-start lg:py-16 lg:pr-14 lg:pl-4 lg:text-right xl:pr-24">
                <div className="w-full max-w-[620px]">
                  <h1
                    id="clinic-hero-title"
                    className="text-[clamp(1.65rem,6.3vw,3.3rem)] font-black leading-[1.35] tracking-tight text-[#081D33] [text-shadow:0_1px_8px_rgba(255,250,242,0.75)] sm:text-[clamp(2.35rem,5.7vw,3.8rem)] lg:text-[clamp(3.6rem,5.4vw,5.9rem)] lg:leading-[1.25]"
                  >
                    دقّة تستحق ثقتك
                  </h1>

                  <div
                    aria-hidden="true"
                    className="mx-auto mt-2 flex w-[94%] justify-center lg:mx-0 lg:mt-4 lg:w-[85%] lg:justify-start"
                  >
                    <svg
                      viewBox="0 0 280 28"
                      fill="none"
                      preserveAspectRatio="none"
                      className="h-[14px] w-full lg:h-[25px]"
                    >
                      <path
                        d="M2 25 Q140 -17 278 20"
                        stroke="#A37E63"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>

                  <p className="mx-auto mt-3 max-w-[290px] text-[clamp(13px,3.5vw,18px)] font-bold leading-[1.8] text-[#081D33] [text-shadow:0_1px_6px_rgba(255,250,242,0.85)] lg:mx-0 lg:mt-5 lg:max-w-[560px] lg:text-[clamp(1.2rem,1.8vw,1.7rem)]">
                    د. رأفت ماجد لطب وتجميل وزراعة الأسنان
                  </p>

                  <p className="mt-5 hidden max-w-[490px] text-lg font-semibold leading-[2.1] text-[#24364B] [text-shadow:0_1px_5px_rgba(255,250,242,0.65)] lg:block xl:text-xl">
                    عناية متكاملة بأسنانك، تجمع بين الخبرة
                    السريرية والتقنيات الحديثة، في بيئة مريحة
                    تمنحك الثقة من أول زيارة.
                  </p>

                  <div className="mx-auto mt-6 grid w-full max-w-[310px] grid-cols-2 items-center gap-2 sm:gap-3 lg:mx-0 lg:mt-9 lg:max-w-[460px] lg:gap-4">
                    <a
                      href="#contact"
                      className="inline-flex min-h-[42px] min-w-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#A37E63] bg-[#A37E63] px-1.5 text-[clamp(10px,2.8vw,12px)] font-bold text-white shadow-[0_5px_14px_rgba(99,67,39,0.15)] hover:border-[#805B43] hover:bg-[#805B43] sm:min-h-[46px] sm:px-4 sm:text-sm lg:min-h-[54px] lg:gap-3 lg:px-6 lg:text-base"
                    >
                      <CalendarDays
                        size={14}
                        strokeWidth={1.8}
                        aria-hidden="true"
                        className="shrink-0 lg:h-6 lg:w-6"
                      />
                      احجز موعدك
                    </a>

                    <a
                      href="#results"
                      className="inline-flex min-h-[42px] min-w-0 items-center justify-center whitespace-nowrap rounded-full border border-[#F1EADA] bg-[#0F2C48]/25 px-1.5 text-[clamp(10px,2.8vw,12px)] font-bold text-white backdrop-blur-[8px] hover:bg-[#0F2C48]/40 sm:min-h-[46px] sm:px-4 sm:text-sm lg:min-h-[54px] lg:px-6 lg:text-base"
                    >
                      شاهد حالاتنا
                    </a>
                  </div>
                </div>
              </div>

              <div className="pointer-events-none absolute bottom-0 left-[-11%] z-10 flex h-[92%] w-[74%] items-end justify-center lg:relative lg:bottom-auto lg:left-auto lg:h-[720px] lg:w-full lg:self-end xl:h-[790px]">
                <div className="relative flex h-full w-full max-w-[475px] items-end justify-center lg:max-w-[585px] xl:max-w-[650px]">
                  <div
                    aria-hidden="true"
                    className="absolute bottom-8 left-1/2 h-[62%] w-[84%] -translate-x-1/2 rounded-full bg-white/28 blur-3xl"
                  />

                  <img
                    src={DOCTOR_IMAGE}
                    alt="الدكتور رأفت ماجد"
                    className="relative z-10 block h-full w-full origin-bottom scale-[1.03] select-none object-contain object-bottom drop-shadow-[0_18px_30px_rgba(32,24,18,0.14)] saturate-[1.03] contrast-[1.02] brightness-[1.01] lg:scale-[1.025]"
                    loading="eager"
                    fetchPriority="high"
                    draggable={false}
                  />
                </div>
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
            ><small aria-hidden="true" dir="ltr" className="inline-block ml-3 align-middle text-sm font-bold tabular-nums text-brand-accent-dark sm:text-lg">02</small> 
              رؤيتنا
            </h2>

            <motion.div
              initial={reducedMotion ? false : { scaleX: 0 }}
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
            className="space-y-6 text-[16px] leading-[2.15] text-brand-muted sm:text-lg lg:text-[19px]"
          >
            <p className="font-semibold">
              عيادات الدكتور رأفت ماجد تجمع بين العلم
              والخبرة السريرية وتقنيات طبّ الأسنان الرقمي
              الحديثة. نبدأ بالاستماع إليك لنفهم ما يزعجك
              وما تتمنّى الوصول إليه. وبعد فحص شامل
              وتشخيص دقيق، نشرح لك ما نراه ونناقش معك
              الخيارات، لنرسم معًا خطة علاج تراعي تفاصيل
              حالتك وأولوياتك، وتحافظ على أسنانك الطبيعية
              كلّما أمكن.
            </p>

            <p className="font-bold">
              وراحتك تبدأ من لحظة حجز موعدك. نهتمّ بوقتك،
              وبدفء الاستقبال، وبأجواء العيادة حتى
              رائحتها. وأثناء العلاج، نوضّح لك كل خطوة
              ونختار التقنيات المناسبة لتخفيف الألم والقلق.
              هكذا نكسب ثقتك، حين تعرف لماذا نوصي بعلاجك،
              وتشارك في قراره، وتلمس أثر هذه العناية في
              كل زيارة.
            </p>
          </motion.div>
        </div>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-3 mx-auto h-[8px] w-[88%] max-w-[1400px] rounded-full border border-[#E2D5C3] bg-[#F1EADA] sm:h-[10px]"
        />
      </section>
    </>
  );
}