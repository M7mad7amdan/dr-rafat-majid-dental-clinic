import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  MessageCircle,
  MessageSquarePlus,
  MoveHorizontal,
  Send,
  Star,
  X,
} from "lucide-react";
import Testimonial3DCard from "./testimonial-3d-card";

const testimonials = [
  {
    id: 1,
    quote:
      "الله يسعدك دكتور، والله إنت صرت دكتورنا المفضل، يا ريت لو عرفناك من زمان! كل الاحترام إلك ومنتشرف جداً إنّا تعرفنا عليك. الله يوفقك بشغلك وتكبر أكتر وأكتر ❤️🙏",
  },
  {
    id: 2,
    quote:
      "شكراً كتير على تعاملك اللطيف وشغلك النضيف، وشكراً لأنك بتشتغل بقلب وبمخافة ربنا. أنا عادةً بخاف من دكاترة الأسنان، بس أول مرة بحياتي بحس إني مرتاحة وما في ولا نتفة خوف. الله يوفقك ويبعتلك الخير بطريقك دايماً.",
  },
  {
    id: 3,
    quote:
      "معك بنقدر نقول وداعاً للفوبيا من دكاترة الأسنان. إنت دكتور بتجمع بين الإتقان والأمان بشغلك، كل التقدير إلك.",
  },
  {
    id: 4,
    quote:
      "للأمانة ما شفت مثل عيادتك من شغل واهتمام وإتقان وذوق وأناقة، بحس حالي بعالم موازي عندك، خاصة بغرفة الانتظار. والحلو إنك بتحب شغلك، وهاد اللي بخليك ناجح وبخلي الناس تحس بأمان وراحة. دكتور مثالي.",
  },
  {
    id: 5,
    quote:
      "والله بيرفكت، كل شي تمام. عملية الزراعة كانت سهلة، ما في وجع ومش مزعجة، والحمد لله بعد الزرعة ما حسيت بإشي وبسرعة شفي مكانها.",
  },
];

const FORM_INDEX = testimonials.length;
const TOTAL_CARDS = testimonials.length + 1;

const WHATSAPP_NUMBER = String(
  import.meta.env.VITE_CLINIC_WHATSAPP || "970568516515"
).replace(/\D/g, "");

const deckSpring = {
  type: "spring",
  stiffness: 185,
  damping: 26,
  mass: 0.9,
};

const cardVariants = {
  enter: (direction) => ({
    opacity: 0.94,
    x: direction > 0 ? 22 : -22,
    y: 22,
    scale: 0.94,
    rotate: direction > 0 ? 2.5 : -2.5,
    zIndex: 30,
  }),

  center: {
    opacity: 1,
    x: 0,
    y: 0,
    scale: 1,
    rotate: 0,
    zIndex: 30,
  },

  exit: (direction) => ({
    opacity: 0,
    x: direction > 0 ? "-115%" : "115%",
    y: -20,
    scale: 0.95,
    rotate: direction > 0 ? -12 : 12,
    zIndex: 40,
  }),
};

function ReviewPreviewCard() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[28px] border border-[#A37E63]/30 bg-[#193B59] p-6 text-center text-white shadow-[0_30px_90px_-35px_rgba(15,44,72,0.55)] sm:rounded-[36px] md:rounded-[42px]"
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border border-white/10" />

      <div className="pointer-events-none absolute -left-16 -bottom-28 h-60 w-60 rounded-full bg-[#A37E63]/15 blur-3xl" />

      <MessageSquarePlus
        size={32}
        className="relative mb-3 text-[#D7B99E]"
      />

      <p className="relative text-xl font-bold sm:text-3xl">
        شاركنا تجربتك
      </p>

      <p className="relative mt-2 text-sm text-white/75 sm:text-base">
        رأيك يصنع فرقًا
      </p>
    </div>
  );
}

function ReviewFormCard({ onClose, isMoving }) {
  const reduced = Boolean(useReducedMotion());

  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [allowPublish, setAllowPublish] = useState(false);
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (rating < 1 || review.trim().length < 10) {
      setError(
        "اختر عدد النجوم واكتب رأيك بما لا يقل عن 10 أحرف."
      );
      return;
    }

    if (!/^[1-9]\d{6,14}$/.test(WHATSAPP_NUMBER)) {
      setError(
        "رقم واتساب العيادة غير مضبوط. يُرجى التواصل مع العيادة."
      );
      return;
    }

    const message = [
      "مرحبًا، أود مشاركة رأيي عن تجربتي في عيادات د. رأفت ماجد.",
      "",
      `الاسم: ${name.trim() || "بدون اسم"}`,
      `التقييم: ${rating} من 5`,
      `التجربة: ${review.trim()}`,
      `الموافقة على نشر الرأي: ${
        allowPublish
          ? "نعم، بعد المراجعة"
          : "لا، للاطلاع الداخلي فقط"
      }`,
      "",
      "هذا الرأي مُرسل للمراجعة، ولا يُنشر تلقائيًا.",
    ].join("\n");

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      message
    )}`;

    const tab = window.open(url, "_blank");

    if (tab) {
      tab.opener = null;
    } else {
      window.location.assign(url);
    }
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[28px] border border-[#DCD0BE]/50 bg-[#0F2C48] text-white shadow-[0_30px_90px_-35px_rgba(15,44,72,0.55)] sm:rounded-[36px] md:rounded-[42px]">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full border border-white/[0.07]" />

      <div className="pointer-events-none absolute -right-24 -bottom-36 h-80 w-80 rounded-full bg-[#A37E63]/15 blur-[65px]" />

      <div className="relative flex h-full min-h-0 flex-col px-4 py-4 sm:px-9 sm:py-6 md:px-10 md:py-7">
        <div className="mb-3 flex shrink-0 items-center justify-between gap-2 sm:mb-4">
          <div className="flex items-center gap-2 rounded-full border border-[#D7B99E]/30 bg-white/10 px-3 py-1.5 text-xs font-bold sm:text-sm">
            <MessageSquarePlus
              size={16}
              aria-hidden="true"
              className="text-[#D7B99E]"
            />

            شاركنا تجربتك
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <p
              className="text-[10px] font-medium tracking-widest text-white/60 sm:text-xs"
              dir="ltr"
            >
              {String(TOTAL_CARDS).padStart(2, "0")}
              {" / "}
              {String(TOTAL_CARDS).padStart(2, "0")}
            </p>

            <motion.button
              type="button"
              onClick={onClose}
              disabled={isMoving}
              aria-label="إغلاق نموذج التقييم والعودة إلى آراء المرضى"
              title="إغلاق النموذج"
              whileHover={
                reduced
                  ? undefined
                  : { scale: 1.08, rotate: 90 }
              }
              whileTap={
                reduced ? undefined : { scale: 0.9 }
              }
              transition={{
                duration: reduced ? 0 : 0.25,
              }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#D7B99E]/35 bg-white/10 text-white transition-colors hover:border-[#A37E63] hover:bg-[#A37E63] disabled:cursor-wait disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7B99E] sm:h-11 sm:w-11"
            >
              <X
                size={19}
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </motion.button>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:#A37E6355_transparent] sm:gap-3"
        >
          <div className="flex shrink-0 items-center justify-between gap-2">
            <div>
              <h3 className="text-[18px] font-bold leading-snug sm:text-[23px]">
                كيف كانت زيارتك؟
              </h3>

              <p className="mt-0.5 text-[11px] text-[#F1EADA] sm:text-xs">
                رأيك بيساعدنا نحسّن تجربتك.
              </p>
            </div>

            <div
              role="group"
              aria-label="اختر تقييمك من خمس نجوم"
              dir="ltr"
              className="flex items-center gap-0.5 sm:gap-1"
            >
              {Array.from({ length: 5 }, (_, index) => {
                const value = index + 1;

                return (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      setRating(value);
                      setError("");
                    }}
                    aria-label={`${value} ${
                      value === 1 ? "نجمة" : "نجوم"
                    } من 5`}
                    aria-pressed={rating === value}
                    className="flex h-9 w-8 items-center justify-center rounded-lg transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D7B99E] sm:h-10 sm:w-9"
                  >
                    <Star
                      size={23}
                      strokeWidth={1.5}
                      fill={
                        value <= rating
                          ? "#D7B99E"
                          : "transparent"
                      }
                      color={
                        value <= rating
                          ? "#D7B99E"
                          : "#D8C5AF"
                      }
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div className="shrink-0">
            <label
              htmlFor="review-visitor-name"
              className="mb-1 block text-xs font-semibold text-[#F1EADA] sm:text-sm"
            >
              الاسم (اختياري)
            </label>

            <input
              id="review-visitor-name"
              name="name"
              type="text"
              maxLength={80}
              autoComplete="name"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              placeholder="كيف تحب يظهر اسمك؟"
              className="h-10 w-full rounded-xl border border-white/20 bg-white/95 px-3.5 text-sm font-medium text-[#0F2C48] outline-none placeholder:text-[#706C65] focus:border-[#D7B99E] focus:ring-2 focus:ring-[#D7B99E]/30 sm:h-11 sm:px-4"
            />
          </div>

          <div className="shrink-0">
            <label
              htmlFor="review-visitor-message"
              className="mb-1 block text-xs font-semibold text-[#F1EADA] sm:text-sm"
            >
              احكيلنا عن تجربتك *
            </label>

            <textarea
              id="review-visitor-message"
              name="review"
              required
              minLength={10}
              maxLength={900}
              rows={2}
              value={review}
              onChange={(event) => {
                setReview(event.target.value);
                setError("");
              }}
              placeholder="شو أكثر إشي عجبك؟ وكيف ممكن نكون أفضل؟"
              className="min-h-[78px] w-full resize-none rounded-xl border border-white/20 bg-white/95 px-3.5 py-2.5 text-sm font-medium leading-6 text-[#0F2C48] outline-none placeholder:text-[#706C65] focus:border-[#D7B99E] focus:ring-2 focus:ring-[#D7B99E]/30 sm:min-h-[86px] sm:px-4"
            />
          </div>

          <label className="flex shrink-0 cursor-pointer items-start gap-2.5 text-[11px] leading-5 text-[#F1EADA] sm:text-xs">
            <input
              type="checkbox"
              checked={allowPublish}
              onChange={(event) =>
                setAllowPublish(event.target.checked)
              }
              className="mt-0.5 h-4 w-4 shrink-0 accent-[#A37E63]"
            />

            أوافق على نشر رأيي بعد مراجعته. عدم الاختيار يعني
            استخدام الرأي داخليًا فقط.
          </label>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700"
            >
              {error}
            </p>
          )}

          <motion.button
            type="submit"
            whileTap={
              reduced ? undefined : { scale: 0.985 }
            }
            className="mt-auto flex min-h-11 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-bold text-[#0F2C48] shadow-[0_10px_30px_rgba(0,0,0,0.12)] transition-colors hover:bg-[#F1EADA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7B99E] sm:min-h-12 sm:text-base"
          >
            <Send size={17} aria-hidden="true" />

            إرسال الرأي عبر واتساب

            <ArrowUpLeft size={15} aria-hidden="true" />
          </motion.button>

          <p className="shrink-0 text-center text-[10px] leading-4 text-[#DCD0BE] sm:text-[11px]">
            ستفتح رسالة واتساب جاهزة؛ يلزم الضغط على إرسال داخل
            واتساب. لا يُنشر رأيك تلقائيًا.
          </p>
        </form>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isMoving, setIsMoving] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const reduced = Boolean(useReducedMotion());

  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)");

    const update = () => {
      setIsMobile(query.matches);
    };

    update();

    query.addEventListener("change", update);

    return () => {
      query.removeEventListener("change", update);
    };
  }, []);

  function move(amount) {
    if (isMoving) return;

    setIsMoving(true);
    setDirection(amount > 0 ? 1 : -1);

    setActiveIndex(
      (current) =>
        (current + amount + TOTAL_CARDS) % TOTAL_CARDS
    );
  }

  function goTo(index) {
    if (isMoving || index === activeIndex) return;

    const forwards =
      (index - activeIndex + TOTAL_CARDS) % TOTAL_CARDS;

    const backwards =
      (activeIndex - index + TOTAL_CARDS) % TOTAL_CARDS;

    setIsMoving(true);
    setDirection(forwards <= backwards ? 1 : -1);
    setActiveIndex(index);
  }

  const isForm = activeIndex === FORM_INDEX;
  const backgroundCards = [2, 1];

  return (
    <section
      id="testimonials"
      dir="rtl"
      aria-labelledby="testimonials-heading"
      className="relative scroll-mt-28 overflow-hidden bg-[#F1EADA] px-4 py-16 text-[#0F2C48] sm:px-6 sm:py-20 md:py-28"
      style={{
        fontFamily:
          '"Tajawal", "IBM Plex Sans Arabic", sans-serif',
      }}
    >
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#A37E63]/10 blur-[100px]" />

      <div className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-[#A37E63]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">
        <motion.header
          initial={
            reduced ? false : { opacity: 0, y: 28 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: reduced ? 0 : 0.65,
          }}
          className="mb-8 text-center sm:mb-12 md:mb-16"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <div
              className="h-px w-9 bg-[#A37E63]"
              aria-hidden="true"
            />

            <p className="text-sm font-bold text-[#805B43] sm:text-base">
              تجارب مرضانا
            </p>

            <div
              className="h-px w-9 bg-[#A37E63]"
              aria-hidden="true"
            />
          </div>

          <h2
            id="testimonials-heading"
            className="text-[30px] font-extrabold leading-[1.4] text-[#0F2C48] sm:text-5xl lg:text-[60px]"
          ><small aria-hidden="true" dir="ltr" className="inline-block ml-3 align-middle text-sm font-bold tabular-nums text-brand-accent-dark sm:text-lg">09</small> 
            كلمات تعبّر عن الثقة
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-[#625E58] sm:text-lg">
            كلمات شاركها مراجعو العيادة عن تجاربهم معنا.
          </p>

          <button
            type="button"
            onClick={() => goTo(FORM_INDEX)}
            disabled={isMoving || isForm}
            className="mx-auto mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-[#DCD0BE] bg-white px-5 text-sm font-bold text-[#805B43] shadow-[0_6px_20px_rgba(15,44,72,0.05)] transition-colors hover:bg-[#F1EADA] disabled:opacity-60"
          >
            <MessageSquarePlus
              size={17}
              aria-hidden="true"
            />

            اكتب تجربتك

            <ArrowUpLeft size={15} aria-hidden="true" />
          </button>
        </motion.header>

        <motion.div
          layout
          transition={
            reduced
              ? { duration: 0 }
              : {
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
          className={`relative mx-auto w-full max-w-[520px] sm:max-w-[740px] ${
            isForm
              ? "h-[500px] sm:h-[520px] lg:h-[480px]"
              : "h-[clamp(200px,58vw,248px)] sm:h-[520px] lg:h-[480px]"
          }`}
          style={{ perspective: "1600px" }}
          aria-roledescription="مجموعة بطاقات آراء المرضى مع بطاقة لإضافة تقييم"
          aria-label="آراء المرضى"
        >
          {backgroundCards.map((depth) => {
            const index =
              (activeIndex + depth) % TOTAL_CARDS;

            return (
              <motion.div
                key={`back-layer-${depth}`}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  zIndex: 20 - depth * 5,
                }}
                initial={false}
                animate={
                  reduced
                    ? {
                        x: 0,
                        y: depth * (isMobile ? 8 : 16),
                        scale:
                          1 -
                          depth *
                            (isMobile ? 0.03 : 0.045),
                      }
                    : {
                        x:
                          depth === 1
                            ? isMobile
                              ? -7
                              : -10
                            : isMobile
                              ? 7
                              : 12,
                        y:
                          depth *
                          (isMobile ? 11 : 23),
                        scale:
                          1 -
                          depth *
                            (isMobile ? 0.035 : 0.055),
                        rotate:
                          depth === 1
                            ? isMobile
                              ? 1
                              : 2.2
                            : isMobile
                              ? -1.2
                              : -2.5,
                      }
                }
                transition={
                  reduced
                    ? { duration: 0 }
                    : deckSpring
                }
              >
                {index === FORM_INDEX ? (
                  <ReviewPreviewCard />
                ) : (
                  <Testimonial3DCard
                    testimonial={testimonials[index]}
                    index={index}
                    total={TOTAL_CARDS}
                    preview
                  />
                )}
              </motion.div>
            );
          })}

          <AnimatePresence
            initial={false}
            custom={direction}
            onExitComplete={() => setIsMoving(false)}
          >
            <motion.div
              key={
                activeIndex === FORM_INDEX
                  ? "review-form"
                  : `review-${testimonials[activeIndex].id}`
              }
              className="absolute inset-0"
              variants={cardVariants}
              custom={direction}
              initial={reduced ? false : "enter"}
              animate="center"
              exit="exit"
              transition={
                reduced
                  ? { duration: 0 }
                  : {
                      x: {
                        duration: 0.42,
                        ease: [0.22, 1, 0.36, 1],
                      },
                      y: deckSpring,
                      scale: deckSpring,
                      rotate: { duration: 0.42 },
                      opacity: { duration: 0.3 },
                    }
              }
            >
              {isForm ? (
                <ReviewFormCard
                  onClose={() => goTo(0)}
                  isMoving={isMoving}
                />
              ) : (
                <Testimonial3DCard
                  testimonial={testimonials[activeIndex]}
                  index={activeIndex}
                  total={TOTAL_CARDS}
                  onSwipe={move}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <div className="relative mt-10 flex items-center justify-center gap-4 sm:mt-14 sm:gap-8">
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={isMoving}
            aria-label="الرأي السابق"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#DCD0BE] bg-white text-[#0F2C48] transition-all duration-300 hover:border-[#0F2C48] hover:bg-[#0F2C48] hover:text-white disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A37E63]"
          >
            <ArrowRight
              size={21}
              aria-hidden="true"
            />
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {Array.from(
              { length: TOTAL_CARDS },
              (_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => goTo(index)}
                  disabled={isMoving}
                  aria-label={
                    index === FORM_INDEX
                      ? "الانتقال إلى بطاقة إضافة تقييم"
                      : `عرض الرأي ${index + 1}`
                  }
                  aria-current={
                    activeIndex === index
                      ? "true"
                      : undefined
                  }
                  className="flex h-10 items-center justify-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A37E63]"
                >
                  <motion.div
                    className="h-2 rounded-full"
                    animate={{
                      width:
                        activeIndex === index ? 26 : 8,
                      backgroundColor:
                        activeIndex === index
                          ? "#0F2C48"
                          : "#D8C5AF",
                    }}
                    transition={{
                      duration: reduced ? 0 : 0.25,
                    }}
                  />
                </button>
              )
            )}
          </div>

          <button
            type="button"
            onClick={() => move(1)}
            disabled={isMoving}
            aria-label="الرأي التالي"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0F2C48] text-white transition-colors hover:bg-[#193B59] disabled:cursor-wait disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A37E63]"
          >
            <ArrowLeft
              size={21}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-center gap-2 text-xs font-medium text-[#625E58] sm:text-sm">
          {isForm ? (
            <>
              <MessageCircle
                size={16}
                className="shrink-0"
                aria-hidden="true"
              />

              <p>
                يمكنك العودة لآراء المرضى بالضغط على زر
                الإغلاق أو الأسهم.
              </p>
            </>
          ) : (
            <>
              <MoveHorizontal
                size={16}
                aria-hidden="true"
              />

              <p className="hidden sm:block">
                اسحب البطاقة يمينًا أو يسارًا لمشاهدة المزيد
              </p>

              <p className="sm:hidden">
                اسحب أفقيًا للتنقل، ومرّر النص للأعلى لقراءته
                كاملًا
              </p>
            </>
          )}
        </div>

        <p
          className="mt-3 text-center text-xs font-medium tracking-widest text-[#625E58]"
          dir="ltr"
          aria-live="polite"
          aria-atomic="true"
        >
          {String(activeIndex + 1).padStart(2, "0")}
          {" / "}
          {String(TOTAL_CARDS).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
}