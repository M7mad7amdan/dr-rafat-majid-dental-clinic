import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowUpLeft,
  CalendarDays,
  ChevronLeft,
  ClipboardList,
  MessageCircle,
  PhoneCall,
  X,
} from "lucide-react";

const CONTACT_PHONE = "+970568516515";

const WHATSAPP_NUMBER = (
  import.meta.env.VITE_CLINIC_WHATSAPP || "970568516515"
).replace(/\D/g, "");

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

const LOGO_IMAGE =
  "/Photos/LogoImg/LogoImg-removebg-preview.png";

const EASE = [0.22, 1, 0.36, 1];

const menuItems = [
  { label: "الواجهة الرئيسية", href: "#home", number: "01" },
  { label: "رؤيتنا", href: "#vision", number: "02" },
  { label: "تعرّف على د. رأفت ماجد", action: "profile", number: "03" },
  { label: "الشهادات والخبرات", href: "#certificates", number: "04" },
  { label: "الأطباء والأخصائيون", href: "#specialists", number: "05" },
  { label: "التكنولوجيا في عياداتنا", href: "#technology", number: "06" },
  { label: "علاجاتنا", href: "#services", number: "07" },
  { label: "حالات من عياداتنا", href: "#results", number: "08" },
  { label: "تجارب المرضى", href: "#testimonials", number: "09" },
  { label: "تواصل معنا", href: "#contact", number: "10" },
];

const desktopLinks = [
  { label: "عن المركز", href: "#vision" },
  { label: "الشهادات والخبرات", href: "#certificates" },
  { label: "علاجاتنا", href: "#services" },
  { label: "حالاتنا", href: "#results" },
];

export default function Navbar() {
  const reducedMotion = Boolean(useReducedMotion());
  const navigate = useNavigate();
  const location = useLocation();

  const pendingProfileRef = useRef(false);

  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [floatingOpen, setFloatingOpen] = useState(false);

  const bookingRef = useRef(null);
  const bookingButtonRef = useRef(null);
  const menuButtonRef = useRef(null);
  const drawerCloseRef = useRef(null);
  const drawerRef = useRef(null);
  const floatingRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        event.key === "Tab" &&
        menuOpen &&
        drawerRef.current
      ) {
        const focusable = Array.from(
          drawerRef.current.querySelectorAll(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        );

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === first
        ) {
          event.preventDefault();
          last?.focus();
        } else if (
          !event.shiftKey &&
          document.activeElement === last
        ) {
          event.preventDefault();
          first?.focus();
        }
      }

      if (event.key === "Escape") {
        if (menuOpen) {
          setMenuOpen(false);
          menuButtonRef.current?.focus();
        }

        if (bookingOpen) {
          setBookingOpen(false);
          bookingButtonRef.current?.focus();
        }

        setFloatingOpen(false);
      }
    };

    const handleOutside = (event) => {
      const target = event.target;

      if (
        bookingOpen &&
        !bookingRef.current?.contains(target)
      ) {
        setBookingOpen(false);
      }

      if (
        floatingOpen &&
        !floatingRef.current?.contains(target)
      ) {
        setFloatingOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handleOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handleOutside);
    };
  }, [menuOpen, bookingOpen, floatingOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    drawerCloseRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  const closePanels = () => {
    setMenuOpen(false);
    setBookingOpen(false);
    setFloatingOpen(false);
  };

  const scrollTo = (href) => {
    closePanels();

    if (
      location.pathname !== "/" ||
      location.hash !== href
    ) {
      navigate(`/${href}`);
      return;
    }

    window.setTimeout(() => {
      const target = document.getElementById(href.slice(1));

      if (!target) return;

      const headerHeight =
        document
          .getElementById("clinic-navbar")
          ?.getBoundingClientRect().height ?? 86;

      const targetTop =
        window.scrollY +
        target.getBoundingClientRect().top -
        headerHeight -
        12;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }, 80);
  };

  useEffect(() => {
    if (
      location.pathname !== "/" ||
      !location.hash
    ) {
      return;
    }

    const timeout = window.setTimeout(() => {
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start",
        });
    }, 100);

    return () => window.clearTimeout(timeout);
  }, [
    location.pathname,
    location.hash,
    reducedMotion,
  ]);

  const triggerDoctorProfile = () => {
    const trigger = document.querySelector(
      'button[aria-label="تعرّف على د. رأفت ماجد"][aria-haspopup="dialog"]'
    );

    trigger?.click();
  };

  const openDoctorProfile = () => {
    closePanels();

    if (location.pathname !== "/") {
      pendingProfileRef.current = true;
      navigate("/#home");
      return;
    }

    window.setTimeout(triggerDoctorProfile, 120);
  };

  useEffect(() => {
    if (
      location.pathname !== "/" ||
      !pendingProfileRef.current
    ) {
      return;
    }

    pendingProfileRef.current = false;

    const timeout = window.setTimeout(
      triggerDoctorProfile,
      160
    );

    return () => window.clearTimeout(timeout);
  }, [location.pathname]);

  const requestCallback = () => {
    try {
      window.sessionStorage.setItem(
        "clinicCallbackRequest",
        "1"
      );
    } catch (error) {
      console.warn(
        "Session storage is unavailable:",
        error
      );
    }

    scrollTo("#contact");

    if (location.pathname === "/") {
      window.dispatchEvent(
        new Event("clinic-callback-request")
      );
    }
  };

  return (
    <>
      <motion.header
        id="clinic-navbar"
        initial={
          reducedMotion
            ? false
            : { opacity: 0, y: -14 }
        }
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: reducedMotion ? 0 : 0.7,
          ease: EASE,
        }}
        dir="rtl"
        className={`fixed inset-x-0 top-0 z-[200] w-full border-b bg-[#F1EADA] transition-[background-color,box-shadow,border-color] duration-300 ${
          scrolled
            ? "border-brand-border shadow-[0_6px_28px_rgba(15,44,72,0.08)]"
            : "border-brand-border/80"
        }`}
        style={{
          fontFamily:
            '"IBM Plex Sans Arabic", "Tajawal", sans-serif',
        }}
      >
        <div className="mx-auto flex h-[82px] max-w-[1600px] items-center justify-between gap-2 px-3 sm:h-[104px] sm:gap-3 sm:px-8 lg:px-12 xl:px-16">
          <div className="flex min-w-0 items-center gap-2 sm:gap-4">
            <button
              ref={menuButtonRef}
              type="button"
              aria-label={
                menuOpen
                  ? "إغلاق قائمة الأقسام"
                  : "فتح قائمة الأقسام"
              }
              aria-controls="clinic-drawer-nav"
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuOpen(true);
                setBookingOpen(false);
                setFloatingOpen(false);
              }}
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-brand-border text-brand-primary transition-colors hover:border-brand-accent hover:bg-brand-accent/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent sm:h-11 sm:w-11"
            >
              <motion.div
                className="flex w-5 flex-col items-end gap-[5px]"
                whileHover={
                  reducedMotion ? undefined : "hover"
                }
                aria-hidden="true"
              >
                <motion.div
                  className="h-[2px] w-5 rounded-full bg-brand-primary"
                  variants={{
                    hover: { width: 14 },
                  }}
                />

                <motion.div
                  className="h-[2px] w-3.5 rounded-full bg-brand-accent"
                  variants={{
                    hover: { width: 20 },
                  }}
                />

                <motion.div
                  className="h-[2px] w-5 rounded-full bg-brand-primary"
                  variants={{
                    hover: { width: 14 },
                  }}
                />
              </motion.div>
            </button>

            <a
              href="/#home"
              onClick={(event) => {
                event.preventDefault();
                scrollTo("#home");
              }}
              className="flex min-w-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-brand-accent"
              aria-label="عيادات د. رأفت ماجد - العودة للرئيسية"
            >
         <motion.div
  className="relative flex h-[76px] w-[clamp(140px,36vw,165px)] shrink-0 items-center justify-center sm:h-[98px] sm:w-[240px]"
  whileHover={
    reducedMotion
      ? undefined
      : { scale: 1.045 }
  }
  transition={{
    duration: reducedMotion ? 0 : 0.35,
    ease: EASE,
  }}
>
  <img
    src={LOGO_IMAGE}
    alt="Dr. Rafat Majid Dental & Aesthetic Clinic"
    fetchPriority="high"
    draggable={false}
    className="pointer-events-none h-full w-full scale-[1.4] select-none object-contain sm:scale-[1.5]"
  />
</motion.div>
            </a>
          </div>

          <nav
            aria-label="روابط سريعة"
            className="hidden items-center gap-7 xl:flex 2xl:gap-10"
          >
            {desktopLinks.map((link) => (
              <a
                key={link.href}
                href={`/${link.href}`}
                onClick={(event) => {
                  event.preventDefault();
                  scrollTo(link.href);
                }}
                className="relative rounded-md py-2 text-[18px] font-bold text-brand-primary transition-colors after:absolute after:bottom-0 after:right-0 after:h-[2px] after:w-full after:origin-right after:scale-x-0 after:bg-brand-accent after:transition-transform after:duration-300 hover:text-brand-accent-dark hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent 2xl:text-[20px]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div
            ref={bookingRef}
            className="relative shrink-0"
          >
            <button
              ref={bookingButtonRef}
              type="button"
              aria-expanded={bookingOpen}
              aria-haspopup="menu"
              aria-controls="clinic-booking-options"
              onClick={() => {
                setBookingOpen((current) => !current);
                setMenuOpen(false);
                setFloatingOpen(false);
              }}
              className="group inline-flex min-h-11 items-center gap-1.5 rounded-full bg-brand-primary px-3 text-[11px] font-bold text-white shadow-[0_7px_18px_rgba(15,44,72,0.18)] transition-colors hover:bg-brand-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary-hover sm:min-h-[50px] sm:gap-3 sm:px-6 sm:text-sm"
            >
              <CalendarDays
                size={17}
                className="hidden min-[360px]:block"
                aria-hidden="true"
              />

              احجز موعدك
            </button>

            <AnimatePresence>
              {bookingOpen && (
                <motion.div
                  id="clinic-booking-options"
                  role="menu"
                  aria-label="طرق حجز الموعد"
                  initial={
                    reducedMotion
                      ? false
                      : {
                          opacity: 0,
                          y: -8,
                          scale: 0.96,
                        }
                  }
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                    y: -8,
                    scale: 0.97,
                  }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.2,
                  }}
                  className="absolute left-0 top-[calc(100%+12px)] z-[225] w-[min(310px,calc(100vw-28px))] rounded-[22px] border border-brand-border bg-brand-surface p-2 shadow-[0_22px_65px_rgba(15,44,72,0.17)]"
                >
                  <p className="px-3 pb-2 pt-2 text-xs font-semibold text-brand-muted">
                    كيف بتحب تتواصل معنا؟
                  </p>

                  <a
                    role="menuitem"
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setBookingOpen(false)}
                    className="flex items-center gap-3 rounded-2xl px-3 py-3 text-brand-primary transition-colors hover:bg-brand-accent/10 focus-visible:bg-brand-accent/10 focus-visible:outline-none"
                  >
                    <MessageCircle
                      size={20}
                      className="text-brand-accent-dark"
                      aria-hidden="true"
                    />

                    <p className="flex-1 text-sm font-bold">
                      واتساب
                    </p>

                    <ArrowUpLeft
                      size={17}
                      aria-hidden="true"
                    />
                  </a>

                  <a
                    role="menuitem"
                    href={`tel:${CONTACT_PHONE}`}
                    onClick={() => setBookingOpen(false)}
                    className="flex items-center gap-3 rounded-2xl px-3 py-3 text-brand-primary transition-colors hover:bg-brand-accent/10 focus-visible:bg-brand-accent/10 focus-visible:outline-none"
                  >
                    <PhoneCall
                      size={20}
                      className="text-brand-primary-hover"
                      aria-hidden="true"
                    />

                    <p className="flex-1 text-sm font-bold">
                      اتصال مباشر
                    </p>

                    <ArrowUpLeft
                      size={17}
                      aria-hidden="true"
                    />
                  </a>

                  <button
                    role="menuitem"
                    type="button"
                    onClick={requestCallback}
                    className="flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-right text-brand-primary transition-colors hover:bg-brand-accent/10 focus-visible:bg-brand-accent/10 focus-visible:outline-none"
                  >
                    <ClipboardList
                      size={20}
                      className="text-brand-primary-hover"
                      aria-hidden="true"
                    />

                    <p className="flex-1 text-sm font-bold">
                      خلّينا نتواصل معك
                    </p>

                    <ChevronLeft
                      size={17}
                      aria-hidden="true"
                    />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[2px] origin-right bg-gradient-to-l from-brand-primary via-brand-accent to-transparent"
          initial={false}
          animate={{
            scaleX: scrolled ? 1 : 0,
            opacity: scrolled ? 1 : 0,
          }}
          transition={{
            duration: reducedMotion ? 0 : 0.42,
            ease: EASE,
          }}
        />
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.button
              type="button"
              aria-label="إغلاق قائمة الأقسام"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.25,
              }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[205] cursor-default bg-brand-primary/55 backdrop-blur-[3px]"
            />

            <motion.aside
              ref={drawerRef}
              id="clinic-drawer-nav"
              dir="rtl"
              role="dialog"
              aria-modal="true"
              aria-label="القائمة الرئيسية"
              initial={
                reducedMotion
                  ? false
                  : { x: "100%" }
              }
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: reducedMotion ? 0 : 0.38,
                ease: EASE,
              }}
              className="fixed inset-y-0 right-0 z-[210] flex w-[min(400px,92vw)] flex-col overflow-hidden bg-brand-surface text-brand-primary shadow-[-20px_0_70px_rgba(0,0,0,0.18)]"
              style={{
                fontFamily:
                  '"IBM Plex Sans Arabic", "Tajawal", sans-serif',
              }}
            >
              <div className="flex shrink-0 items-center justify-between border-b border-brand-border px-6 py-6">
                <div>
                  <p className="text-lg font-bold">
                    عيادات د. رأفت ماجد
                  </p>

                  <p className="mt-1 text-xs font-semibold text-brand-accent-dark">
                    طب وتجميل وزراعة الأسنان
                  </p>
                </div>

                <button
                  ref={drawerCloseRef}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label="إغلاق القائمة"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-brand-border bg-brand-surface transition-colors hover:bg-brand-accent/10 focus-visible:outline-2 focus-visible:outline-brand-accent"
                >
                  <X size={21} aria-hidden="true" />
                </button>
              </div>

              <nav
                aria-label="أقسام العيادة"
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-5 sm:px-6"
              >
                {menuItems.map((item, index) =>
                  item.action === "profile" ? (
                    <motion.button
                      initial={
                        reducedMotion
                          ? false
                          : { opacity: 0, x: 16 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: reducedMotion
                          ? 0
                          : index * 0.035,
                      }}
                      key="doctor-profile"
                      type="button"
                      onClick={openDoctorProfile}
                      className="group flex min-h-[56px] w-full items-center gap-4 rounded-2xl px-3 py-3 text-right text-brand-primary transition-colors hover:bg-brand-accent/10 focus-visible:bg-brand-accent/10 focus-visible:outline-none"
                    >
                      <p className="w-6 shrink-0 text-xs font-semibold tabular-nums text-brand-accent-dark">
                        {item.number}
                      </p>

                      <p className="flex-1 text-[15px] font-semibold leading-6">
                        {item.label}
                      </p>

                      <ChevronLeft
                        size={17}
                        className="text-brand-accent transition-transform group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </motion.button>
                  ) : (
                    <motion.a
                      initial={
                        reducedMotion
                          ? false
                          : { opacity: 0, x: 16 }
                      }
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: reducedMotion
                          ? 0
                          : index * 0.035,
                      }}
                      key={item.href}
                      href={`/${item.href}`}
                      onClick={(event) => {
                        event.preventDefault();
                        scrollTo(item.href);
                      }}
                      className="group flex min-h-[56px] items-center gap-4 rounded-2xl px-3 py-3 text-brand-primary transition-colors hover:bg-brand-accent/10 focus-visible:bg-brand-accent/10 focus-visible:outline-none"
                    >
                      <p className="w-6 shrink-0 text-xs font-semibold tabular-nums text-brand-accent-dark">
                        {item.number}
                      </p>

                      <p className="flex-1 text-[15px] font-semibold leading-6">
                        {item.label}
                      </p>

                      <ChevronLeft
                        size={17}
                        className="text-brand-accent transition-transform group-hover:-translate-x-1"
                        aria-hidden="true"
                      />
                    </motion.a>
                  )
                )}
              </nav>

              <div className="shrink-0 border-t border-brand-border p-5">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    requestCallback();
                  }}
                  className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-primary px-5 text-sm font-bold text-white transition-colors hover:bg-brand-primary-hover"
                >
                  احجز موعدك

                  <ArrowUpLeft
                    size={17}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      <div
        ref={floatingRef}
        dir="rtl"
        className="fixed bottom-[max(16px,env(safe-area-inset-bottom))] left-4 z-[190] sm:bottom-6 sm:left-6"
        style={{
          fontFamily:
            '"IBM Plex Sans Arabic", "Tajawal", sans-serif',
        }}
      >
        <AnimatePresence>
          {floatingOpen && (
            <motion.div
              id="clinic-quick-contact"
              initial={
                reducedMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 10,
                      scale: 0.95,
                    }
              }
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 9,
                scale: 0.95,
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.19,
              }}
              className="absolute bottom-[calc(100%+10px)] left-0 w-[220px] rounded-[19px] border border-brand-border bg-brand-surface p-2 shadow-[0_16px_48px_rgba(15,44,72,0.18)]"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setFloatingOpen(false)}
                className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-[13px] font-bold text-brand-primary transition-colors hover:bg-brand-accent/10 focus-visible:outline-brand-primary-hover"
              >
                <MessageCircle
                  size={19}
                  className="text-brand-accent-dark"
                  aria-hidden="true"
                />

                راسلنا واتساب
              </a>

              <a
                href={`tel:${CONTACT_PHONE}`}
                onClick={() => setFloatingOpen(false)}
                className="flex min-h-11 items-center gap-3 rounded-xl px-3 text-[13px] font-bold text-brand-primary transition-colors hover:bg-brand-accent/10 focus-visible:outline-brand-primary-hover"
              >
                <PhoneCall
                  size={19}
                  className="text-brand-primary-hover"
                  aria-hidden="true"
                />

                اتصل الآن
              </a>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="button"
          aria-label={
            floatingOpen
              ? "إغلاق خيارات التواصل"
              : "فتح خيارات التواصل السريع"
          }
          aria-expanded={floatingOpen}
          aria-controls="clinic-quick-contact"
          onClick={() => {
            setFloatingOpen((current) => !current);
            setBookingOpen(false);
          }}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-brand-primary text-white shadow-[0_10px_28px_rgba(15,44,72,0.27)] transition-transform duration-200 hover:scale-[1.04] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-primary-hover sm:h-[52px] sm:w-[52px]"
        >
          {floatingOpen ? (
            <X size={21} aria-hidden="true" />
          ) : (
            <MessageCircle size={22} aria-hidden="true" />
          )}
        </button>
      </div>
    </>
  );
}