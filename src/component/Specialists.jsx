import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { UserRound } from "lucide-react";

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
      transition={{ duration: reduced ? 0 : 0.85, delay: reduced ? 0 : (index % 3) * 0.12, ease: EASE }}
      className={`group min-w-0 ${index % 3 === 1 ? "lg:mt-16" : ""}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-[#E2D5C3] rounded-t-[3rem] rounded-b-[0.35rem] sm:rounded-t-[5rem]">
        {failed ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#0E2B49]">
            <UserRound size={56} strokeWidth={1} aria-hidden="true" />
            <p className="text-sm">صورة الطبيب قريبًا</p>
          </div>
        ) : (
          <img src={doctor.image} alt={doctor.name} loading="lazy" decoding="async" onError={() => setFailed(true)} className="h-full w-full object-cover object-[50%_25%] motion-safe:transition-transform motion-safe:duration-700 motion-safe:group-hover:scale-105" />
        )}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-[inherit] border border-[#A37E63]/35" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#0E2B49]/15 to-transparent" />
      </div>
      <div className="pt-5 sm:pt-7">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold leading-relaxed text-[#0E2B49] sm:text-2xl lg:text-[28px]">{doctor.name}</h3>
          <p aria-hidden="true" dir="ltr" className="pt-1 text-sm font-medium tabular-nums text-[#89634A]">{String(index + 1).padStart(2, "0")}</p>
        </div>
        <p className="mt-1 text-base font-semibold leading-7 text-[#89634A] sm:text-lg">{doctor.specialty}</p>
        <div aria-hidden="true" className="relative my-4 h-px overflow-hidden bg-[#E2D5C3]">
          <div className="absolute inset-y-0 right-0 w-10 bg-[#A37E63] motion-safe:transition-all motion-safe:duration-500 group-hover:w-full" />
        </div>
        <p className="text-sm leading-7 text-[#52616C] sm:text-base">{doctor.experience}</p>
      </div>
    </motion.article>
  );
}

export default function Specialists() {
  const reduced = Boolean(useReducedMotion());

  return (
    <section id="specialists" dir="rtl" aria-labelledby="specialists-heading" className="relative isolate scroll-mt-28 overflow-hidden border-y border-[#E2D5C3] bg-[#FAF8F3] px-6 py-16 text-[#0E2B49] sm:px-10 sm:py-24 lg:px-16 lg:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-44 -top-44 h-[420px] w-[420px] rounded-full border border-[#A37E63]/15" />
      <div className="relative mx-auto max-w-[1300px]">
        <motion.header initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: reduced ? 0 : 0.8, ease: EASE }} className="mb-10 grid items-end gap-5 border-b border-[#E2D5C3] pb-8 sm:mb-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div aria-hidden="true" className="h-px w-10 bg-[#A37E63]" />
              <p className="text-sm font-semibold text-[#89634A] sm:text-base">تعرّف على فريقنا</p>
            </div>
            <h2 id="specialists-heading" className="text-[clamp(2rem,5vw,3.6rem)] font-bold leading-[1.4]">الأطباء والأخصائيون</h2>
          </div>
          <p className="max-w-lg text-base leading-8 text-[#52616C] sm:text-lg">تعرّف على فريق الأطباء والأخصائيين في عياداتنا، واكتشف اختصاص كل طبيب وخبرته المهنية.</p>
        </motion.header>
        <div className="mx-auto grid max-w-[440px] grid-cols-1 gap-x-8 gap-y-12 sm:max-w-none sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-16">
          {doctors.map((doctor, index) => <DoctorPortrait key={doctor.id} doctor={doctor} index={index} reduced={reduced} />)}
        </div>
      </div>
    </section>
  );
}
