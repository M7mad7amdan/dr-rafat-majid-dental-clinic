import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  UserRound,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

const doctors = [
  {
    id: "doctor-1",
    name: "د. أحمد خالد",
    specialty: "أخصائي زراعة الأسنان",
    experience:
      "12 عامًا من الخبرة في زراعة الأسنان وجراحة الفم وإعادة تأهيل الابتسامة باستخدام التقنيات الحديثة.",
    image:
      "https://images.pexels.com/photos/37458046/pexels-photo-37458046.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "doctor-2",
    name: "د. محمد محمود",
    specialty: "أخصائي تقويم الأسنان",
    experience:
      "8 أعوام من الخبرة في تقويم الأسنان التقليدي والشفاف وتصحيح مشكلات الإطباق.",
    image:
      "https://images.pexels.com/photos/5452293/pexels-photo-5452293.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
  {
    id: "doctor-3",
    name: "د. عمر يوسف",
    specialty: "أخصائي علاج العصب",
    experience:
      "10 أعوام من الخبرة في علاج قنوات الجذور والعلاجات المتقدمة للحفاظ على الأسنان الطبيعية.",
    image:
      "https://images.pexels.com/photos/37458052/pexels-photo-37458052.jpeg?auto=compress&cs=tinysrgb&w=800",
  },
];

const EASE = [0.22, 1, 0.36, 1];

function DoctorPortrait({ doctor, index, reduced }) {
  const [failed, setFailed] = useState(false);

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: reduced ? 0 : 0.85,
        delay: reduced ? 0 : (index % 3) * 0.12,
        ease: EASE,
      }}
      className={`group min-w-0 ${
        index % 3 === 1 ? "lg:mt-16" : ""
      }`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-t-[2.5rem] rounded-b-[0.35rem] bg-[#DCD0BE] sm:rounded-t-[5rem]">
        {failed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#0F2C48]">
            <UserRound
              size={42}
              strokeWidth={1}
              aria-hidden="true"
            />

            <p className="text-xs sm:text-sm">
              صورة الطبيب قريبًا
            </p>
          </div>
        ) : (
          <img
            src={doctor.image}
            alt={doctor.name}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-[50%_25%] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105"
          />
        )}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] border border-[#A37E63]/35"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0F2C48]/15 to-transparent"
        />
      </div>

      <div className="pt-4 sm:pt-7">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-bold leading-relaxed text-[#0F2C48] sm:text-2xl lg:text-[28px]">
            {doctor.name}
          </h3>

          <p
            aria-hidden="true"
            dir="ltr"
            className="hidden pt-1 text-sm font-medium tabular-nums text-[#805B43] sm:block"
          >
            {String(index + 1).padStart(2, "0")}
          </p>
        </div>

        <p className="mt-1 text-[13px] font-semibold leading-6 text-[#805B43] sm:text-lg sm:leading-7">
          {doctor.specialty}
        </p>

        <div
          aria-hidden="true"
          className="relative my-3 h-px overflow-hidden bg-[#DCD0BE] sm:my-4"
        >
          <div className="absolute inset-y-0 right-0 w-10 bg-[#A37E63] motion-safe:transition-all motion-safe:duration-500 group-hover:w-full" />
        </div>

        <p className="text-xs leading-6 text-[#625E58] sm:text-base sm:leading-7">
          {doctor.experience}
        </p>
      </div>
    </motion.article>
  );
}

export default function Specialists() {
  const reduced = Boolean(useReducedMotion());

  const sliderRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);

  const maxIndex = Math.max(0, doctors.length - 2);

  const scrollToIndex = (index) => {
    const slider = sliderRef.current;

    if (!slider) return;

    const nextIndex = Math.max(
      0,
      Math.min(index, maxIndex)
    );

    const item = slider.children[nextIndex];

    if (!item) return;

    const sliderRect = slider.getBoundingClientRect();
    const itemRect = item.getBoundingClientRect();

    slider.scrollBy({
      left: itemRect.right - sliderRect.right,
      behavior: reduced ? "instant" : "smooth",
    });
  };

  const handleScroll = () => {
    const slider = sliderRef.current;

    if (!slider || !slider.children[0]) return;

    const itemWidth =
      slider.children[0].getBoundingClientRect().width;

    const gap =
      parseFloat(getComputedStyle(slider).columnGap) || 0;

    const index = Math.round(
      Math.abs(slider.scrollLeft) / (itemWidth + gap)
    );

    setActiveIndex(
      Math.max(0, Math.min(index, maxIndex))
    );
  };

  return (
    <section
      id="specialists"
      dir="rtl"
      aria-labelledby="specialists-heading"
      className="relative isolate scroll-mt-28 overflow-hidden border-y border-[#DCD0BE] bg-[#F1EADA] px-4 py-14 text-[#0F2C48] sm:px-10 sm:py-24 lg:px-16 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-44 -top-44 h-[420px] w-[420px] rounded-full border border-[#A37E63]/15"
      />

      <div className="relative mx-auto max-w-[1300px]">
        <motion.header
          initial={
            reduced ? false : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: reduced ? 0 : 0.8,
            ease: EASE,
          }}
          className="mb-8 grid items-end gap-5 border-b border-[#DCD0BE] pb-7 sm:mb-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16"
        >
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div
                aria-hidden="true"
                className="h-px w-10 bg-[#A37E63]"
              />

              <p className="text-sm font-semibold text-[#805B43] sm:text-base">
                تعرّف على فريقنا
              </p>
            </div>

            <h2
              id="specialists-heading"
              className="text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[1.4]"
            ><small aria-hidden="true" dir="ltr" className="inline-block ml-3 align-middle text-sm font-bold tabular-nums text-brand-accent-dark sm:text-lg">05</small> 
              الأطباء والأخصائيون
            </h2>
          </div>

          <p className="max-w-lg text-sm leading-7 text-[#625E58] sm:text-lg sm:leading-8">
            تعرّف على فريق الأطباء والأخصائيين في
            عياداتنا، واكتشف اختصاص كل طبيب وخبرته
            المهنية.
          </p>
        </motion.header>

        <div
          ref={sliderRef}
          onScroll={handleScroll}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:hidden"
        >
          {doctors.map((doctor, index) => (
            <div
              key={doctor.id}
              className="w-[calc((100%-16px)/2)] shrink-0 snap-start"
            >
              <DoctorPortrait
                doctor={doctor}
                index={index}
                reduced={reduced}
              />
            </div>
          ))}
        </div>

        {maxIndex > 0 && (
          <div
            dir="ltr"
            className="mt-7 flex items-center justify-center gap-5 lg:hidden"
          >
            <motion.button
              type="button"
              whileTap={reduced ? {} : { scale: 0.9 }}
              onClick={() => scrollToIndex(activeIndex + 1)}
              disabled={activeIndex >= maxIndex}
              aria-label="الطبيب التالي"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#A37E63]/50 bg-[#F1EADA] text-[#0F2C48] transition-colors hover:bg-[#0F2C48] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowLeft size={19} strokeWidth={1.7} />
            </motion.button>

            <div
              dir="rtl"
              className="flex items-center gap-2"
            >
              {Array.from(
                { length: maxIndex + 1 },
                (_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => scrollToIndex(index)}
                    aria-label={`عرض المجموعة ${index + 1}`}
                    aria-current={
                      activeIndex === index ? "true" : undefined
                    }
                    className="flex h-8 min-w-4 items-center justify-center"
                  >
                    <motion.div
                      animate={{
                        width: activeIndex === index ? 26 : 7,
                        backgroundColor:
                          activeIndex === index
                            ? "#A37E63"
                            : "#DCD0BE",
                      }}
                      transition={{
                        duration: reduced ? 0 : 0.3,
                      }}
                      className="h-[5px] rounded-full"
                    />
                  </button>
                )
              )}
            </div>

            <motion.button
              type="button"
              whileTap={reduced ? {} : { scale: 0.9 }}
              onClick={() => scrollToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="الطبيب السابق"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#A37E63]/50 bg-[#F1EADA] text-[#0F2C48] transition-colors hover:bg-[#0F2C48] hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
            >
              <ArrowRight size={19} strokeWidth={1.7} />
            </motion.button>
          </div>
        )}

        <div className="hidden grid-cols-3 gap-x-12 gap-y-16 lg:grid">
          {doctors.map((doctor, index) => (
            <DoctorPortrait
              key={doctor.id}
              doctor={doctor}
              index={index}
              reduced={reduced}
            />
          ))}
        </div>
      </div>
    </section>
  );
}