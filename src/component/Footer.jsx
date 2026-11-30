import { motion, useReducedMotion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import {
  FaInstagram,
  FaFacebookF,
  FaLinkedinIn,
  FaYoutube,
} from "react-icons/fa6";

const WHATSAPP_NUMBER = (
  import.meta.env.VITE_CLINIC_WHATSAPP || "970568516515"
).replace(/\D/g, "");

const WHATSAPP_MESSAGE =
  "مرحبًا، أود الاستفسار وحجز موعد لدى عيادات الدكتور رأفت ماجد لطب وتجميل الأسنان.";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

const footerLinks = [
  { label: "الرئيسية", href: "#home" },
  { label: "نتائج المرضى", href: "#results" },
  { label: "خدماتنا", href: "#services" },
  { label: "لماذا نحن", href: "#why-us" },
  { label: "آراء المرضى", href: "#testimonials" },
  { label: "تواصل معنا", href: "#contact" },
];

const socialLinks = [
  { name: "Instagram", Icon: FaInstagram, href: "" },
  { name: "Facebook", Icon: FaFacebookF, href: "" },
  { name: "LinkedIn", Icon: FaLinkedinIn, href: "" },
  { name: "YouTube", Icon: FaYoutube, href: "" },
];

export default function Footer() {
  const reduceMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduceMotion ? 0 : 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: {
      opacity: reduceMotion ? 1 : 0,
      y: reduceMotion ? 0 : 25,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reduceMotion ? 0 : 0.7,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <footer
      dir="rtl"
      className="relative w-full overflow-hidden border-t border-[#E2D5C3] bg-[#F1EADA] text-[#0E2B49]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 h-[400px] w-[400px] rounded-full border border-[#A37E63]/15"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 -left-48 h-[500px] w-[500px] rounded-full border border-[#A37E63]/15"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 pb-7 pt-14 sm:px-8 md:pt-20 lg:px-12">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={containerVariants}
          className="flex flex-col items-center text-center"
        >
          <motion.a
            href="/#home"
            aria-label="العودة إلى الرئيسية"
            variants={itemVariants}
            whileHover={
              reduceMotion
                ? undefined
                : { y: -5, scale: 1.03 }
            }
            whileTap={
              reduceMotion ? undefined : { scale: 0.98 }
            }
            className="group relative mb-10 block h-[170px] w-[270px] overflow-hidden rounded-[50%] border border-[#A37E63]/35 shadow-[0_8px_35px_rgba(14,43,73,0.06)] transition-shadow duration-500 hover:shadow-[0_15px_45px_rgba(163,126,99,0.18)] sm:mb-12 sm:h-[210px] sm:w-[340px]"
          >
            <img
              src="/Photos/LogoImg/LogoImg.PNG"
              alt="عيادات الدكتور رأفت ماجد لطب وتجميل الأسنان"
              className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 motion-safe:group-hover:scale-105"
              loading="lazy"
            />
          </motion.a>

          <motion.nav
            variants={itemVariants}
            aria-label="روابط التذييل"
            className="w-full"
          >
            <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-5 sm:gap-x-10 lg:gap-x-12">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={`/${link.href}`}
                    className="relative inline-block py-2 text-[16px] font-semibold text-[#0E2B49] transition-colors duration-300 after:absolute after:bottom-0 after:right-0 after:h-[2px] after:w-0 after:rounded-full after:bg-[#A37E63] after:transition-all after:duration-300 hover:text-[#89634A] hover:after:w-full sm:text-[19px]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 sm:mt-12 sm:gap-6"
          >
            {socialLinks.map(({ name, Icon, href }) => {
              const className =
                "flex h-12 w-12 items-center justify-center rounded-full border border-[#A37E63]/45 text-[#0E2B49] sm:h-14 sm:w-14";

              if (!href) {
                return (
                  <div
                    key={name}
                    role="img"
                    aria-label={`${name} — الرابط غير متاح حاليًا`}
                    title={`${name} — الرابط غير متاح حاليًا`}
                    className={`${className} opacity-60`}
                  >
                    <Icon size={22} aria-hidden="true" />
                  </div>
                );
              }

              return (
                <motion.a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -5, scale: 1.06 }
                  }
                  whileTap={
                    reduceMotion ? undefined : { scale: 0.94 }
                  }
                  className={`${className} transition-colors duration-300 hover:border-[#0E2B49] hover:bg-[#0E2B49] hover:text-[#F1EADA]`}
                >
                  <Icon size={22} aria-hidden="true" />
                </motion.a>
              );
            })}
          </motion.div>

          <motion.a
            variants={itemVariants}
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={
              reduceMotion ? undefined : { y: -3 }
            }
            whileTap={
              reduceMotion ? undefined : { scale: 0.97 }
            }
            className="mt-10 rounded-full border border-[#0E2B49] bg-[#0E2B49] px-10 py-4 text-base font-bold text-[#F1EADA] transition-colors duration-300 hover:bg-transparent hover:text-[#0E2B49]"
          >
            احجز موعدك الآن
          </motion.a>
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: reduceMotion ? 0 : 1,
          }}
          className="mx-auto mt-12 h-px w-full origin-center bg-gradient-to-r from-transparent via-[#A37E63]/60 to-transparent sm:mt-16"
        />

        <div className="flex flex-col items-center justify-between gap-5 pt-7 text-center sm:flex-row sm:text-right">
          <p className="text-[13px] leading-7 text-[#0E2B49]/75 sm:text-sm">
            © {new Date().getFullYear()} عيادات الدكتور رأفت ماجد
            لطب وتجميل الأسنان. جميع الحقوق محفوظة.
          </p>

          <motion.button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: reduceMotion ? "auto" : "smooth",
              })
            }
            whileHover={
              reduceMotion ? undefined : { y: -3 }
            }
            className="group flex cursor-pointer items-center gap-3 text-sm font-medium text-[#0E2B49] transition-colors hover:text-[#89634A]"
          >
            العودة إلى الأعلى

            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#A37E63]/50 transition-colors duration-300 group-hover:border-[#0E2B49] group-hover:bg-[#0E2B49] group-hover:text-white">
              <ArrowUp size={18} strokeWidth={1.7} />
            </div>
          </motion.button>
        </div>
      </div>
    </footer>
  );
}