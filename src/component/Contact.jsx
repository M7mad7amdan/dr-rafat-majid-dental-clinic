import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import { Check, ChevronDown, MapPin, Phone } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { useLocation } from 'react-router-dom'
import { services as dentalServices } from '../data/services'

const clinic = {
  name: 'عيادات د. رأفت ماجد لطب وتجميل وزراعة الأسنان',
  location: 'رام الله، فلسطين',
  phone: '+970568516515',
  phoneDisplay: '+970 56 851 6515',
  whatsapp: '970568516515',
  hours: [],
  mapEmbedUrl: '',
  mapLink: '',
}

const legacyServices = [
  'علاج تسوس الأسنان',
  'علاج عصب الأسنان',
  'زراعة الأسنان',
  'فينيرز وتلبيس زركون',
  'الحشوات التجميلية والعلاجية',
  'تجميل وعلاج اللثة',
  'تقويم الأسنان',
  'تبييض الأسنان بالليزر',
  'زراعة العظم',
  'تجميل الأسنان وابتسامة هوليود',
  'إعادة تأهيل الفم والأسنان',
  'تصميم الابتسامة الرقمي',
  'تركيبات وتلبيسات الأسنان',
  'علاجات الأطفال',
  'استشارة عامة',
]

const services = [...dentalServices.map((service) => service.title), 'استشارة عامة']

const steps = ['أرسل الطلب', 'نتواصل معك', 'نؤكد الموعد']

const fieldOrder = ['name', 'phone', 'service', 'date']

const initialValues = { name: '', phone: '', service: '', date: '', notes: '' }

const ease = [0.22, 1, 0.36, 1]

const bodyFont = { fontFamily: "'IBM Plex Sans Arabic', 'Tajawal', sans-serif" }
const headingFont = { fontFamily: "'Tajawal', 'IBM Plex Sans Arabic', sans-serif" }

const viewport = { once: true, amount: 0.12 }

const stage = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.22, ease: 'easeIn' } },
}

const rise = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } },
}

const grow = {
  hidden: { scaleX: 0 },
  show: { scaleX: 1, transition: { duration: 1.1, ease } },
}

const controlBase =
  'block w-full bg-transparent text-base text-[#F1EADA] outline-hidden placeholder:text-[#DCD0BE]/60 sm:text-lg autofill:shadow-[inset_0_0_0_1000px_#0F2C48] autofill:[-webkit-text-fill-color:#F1EADA]'

const dateFormatter = new Intl.DateTimeFormat('ar-PS-u-nu-latn', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
})

const phonePatterns = [
  /^(?:(?:\+|00)(?:970|972)0?|0)?5\d{8}$/,
  /^(?:(?:\+|00)(?:970|972)0?|0)?[2-489]\d{7}$/,
  /^(?:\+|00)[1-9]\d{8,13}$/,
]

const toLatinDigits = (text) =>
  text.replace(/[٠-٩۰-۹]/g, (digit) => {
    const arabic = '٠١٢٣٤٥٦٧٨٩'.indexOf(digit)
    return String(arabic > -1 ? arabic : '۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))
  })

const normalizePhone = (raw) => toLatinDigits(raw).replace(/[\s()-]/g, '')

const cleanName = (raw) => raw.trim().replace(/\s+/g, ' ')

const pad = (number) => String(number).padStart(2, '0')

const toISODate = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

const formatArabicDate = (iso) => {
  const [year, month, day] = iso.split('-').map(Number)
  return dateFormatter.format(new Date(year, month - 1, day))
}

const createDateLimits = () => {
  const today = new Date()
  const limit = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate())
  return { min: toISODate(today), max: toISODate(limit) }
}

const normalizeArabic = (text) =>
  text
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/\s+/g, ' ')
    .trim()

const matchService = (value) => {
  if (!value) return ''
  const target = normalizeArabic(value)
  if (target.length < 3) return ''
  const exact = services.find((service) => normalizeArabic(service) === target)
  if (exact) return exact
  const legacyIndex = legacyServices.findIndex((service) => normalizeArabic(service) === target)
  if (legacyIndex >= 0) return services[legacyIndex] || ''
  return (
    services.find((service) => {
      const candidate = normalizeArabic(service)
      return candidate.includes(target) || target.includes(candidate)
    }) || ''
  )
}

const extractServiceName = (detail) => {
  if (typeof detail === 'string') return detail
  if (detail && typeof detail === 'object') {
    return detail.service || detail.title || detail.name || detail.label || detail.value || ''
  }
  return ''
}

const readStoredService = () => {
  try {
    const raw = window.sessionStorage.getItem('selectedDentalService')
    if (!raw) return ''
    try {
      return extractServiceName(JSON.parse(raw)) || raw
    } catch {
      return raw
    }
  } catch {
    return ''
  }
}

const validate = (values, limits) => {
  const errors = {}
  const name = cleanName(values.name)

  if (!name) errors.name = 'يرجى كتابة اسمك الكامل'
  else if (!/^[\p{L}\p{M}\s'’.-]+$/u.test(name)) errors.name = 'يرجى كتابة الاسم بالحروف فقط'
  else if (name.length < 5 || name.split(' ').length < 2) errors.name = 'يرجى كتابة الاسم الأول واسم العائلة'

  const phone = normalizePhone(values.phone)

  if (!phone) errors.phone = 'يرجى إدخال رقم هاتفك'
  else if (!phonePatterns.some((pattern) => pattern.test(phone))) {
    errors.phone = 'يرجى إدخال رقم هاتف صحيح، مثل 05XXXXXXXX'
  }

  if (!values.service) errors.service = 'يرجى اختيار الخدمة المطلوبة'

  if (!values.date) errors.date = 'يرجى اختيار تاريخ مفضّل لموعدك'
  else if (!/^\d{4}-\d{2}-\d{2}$/.test(values.date)) errors.date = 'يرجى إدخال تاريخ صحيح'
  else if (values.date < limits.min) errors.date = 'لا يمكن اختيار تاريخ سبق اليوم، يرجى اختيار تاريخ قادم'
  else if (values.date > limits.max) errors.date = 'يرجى اختيار تاريخ خلال السنة القادمة'

  return errors
}

const buildRequest = (values) => {
  const name = cleanName(values.name)
  const phone = normalizePhone(values.phone)
  const notes = values.notes.trim()
  const date = formatArabicDate(values.date)

  const lines = [
    '*طلب موعد جديد*',
    'السلام عليكم ورحمة الله،',
    `أرغب بطلب موعد في ${clinic.name}.`,
    '',
    `• الاسم: ${name}`,
    `• رقم الهاتف: ${phone}`,
    `• الخدمة المطلوبة: ${values.service}`,
    `• التاريخ المفضّل: ${date}`,
  ]

  if (notes) lines.push(`• ملاحظات: ${notes}`)

  lines.push(
    '',
    'أرجو التواصل معي لتأكيد الموعد المناسب. أعلم أن هذه الرسالة طلب موعد وليست موعدًا مؤكدًا.',
    'شكرًا لكم.'
  )

  const summary = [
    { label: 'الاسم', value: name },
    { label: 'رقم الهاتف', value: phone, ltr: true },
    { label: 'الخدمة المطلوبة', value: values.service },
    { label: 'التاريخ المفضّل', value: date },
  ]

  if (notes) summary.push({ label: 'ملاحظات', value: notes })

  return {
    url: `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`,
    summary,
  }
}

const Frame = () => {
  const reducedMotion = useReducedMotion()

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-3 sm:inset-4">
      <svg className="h-full w-full overflow-visible" fill="none" focusable="false">
        <motion.rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          rx="18"
          ry="18"
          stroke="#A37E63"
          strokeOpacity="0.55"
          strokeWidth="1"
          initial={{ pathLength: reducedMotion ? 1 : 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={viewport}
          transition={{ duration: reducedMotion ? 0 : 2.2, ease }}
        />
      </svg>
    </div>
  )
}

const Field = ({ name, label, optional, error, hint, aside, className = '', children }) => {
  const [focused, setFocused] = useState(false)
  const controlId = `contact-${name}`
  const messageId = error ? `${controlId}-error` : hint ? `${controlId}-hint` : undefined

  return (
    <motion.div
      variants={rise}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      className={`group scroll-mb-32 scroll-mt-28 ${className}`}
    >
      <div className="flex items-baseline gap-3">
        <label
          htmlFor={controlId}
          className="text-sm font-medium text-[#DCD0BE] transition-colors duration-300 group-focus-within:text-[#F1EADA] motion-reduce:transition-none sm:text-base"
        >
          {label}
        </label>
        {optional && <small className="text-xs text-[#DCD0BE]/70">اختياري</small>}
      </div>

      <div className="relative mt-1.5 rounded-[18px] border border-[#DCD0BE]/25 px-4 sm:px-5">
        {children({ id: controlId, 'aria-invalid': Boolean(error), 'aria-describedby': messageId })}
        <motion.div
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: focused || error ? 1 : 0 }}
          transition={{ duration: 0.5, ease }}
          style={{ originX: 1 }}
          className={`pointer-events-none absolute inset-x-4 bottom-0 h-0.5 rounded-full ${error ? 'bg-[#F2A99B]' : 'bg-[#A37E63]'}`}
        />
      </div>

      <div className="flex min-h-5 items-start justify-between gap-4 pt-1">
        <div className="min-w-0 flex-1">
          <AnimatePresence mode="wait" initial={false}>
            {error ? (
              <motion.p
                key="error"
                id={`${controlId}-error`}
                role="alert"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25, ease }}
                className="text-sm leading-6 text-[#F2A99B]"
              >
                {error}
              </motion.p>
            ) : hint ? (
              <motion.p
                key="hint"
                id={`${controlId}-hint`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="text-sm leading-6 text-[#DCD0BE]/70"
              >
                {hint}
              </motion.p>
            ) : null}
          </AnimatePresence>
        </div>
        {aside}
      </div>
    </motion.div>
  )
}

const ServiceSelect = ({ a11y, value, onChange, onTouch }) => {
  const reducedMotion = useReducedMotion()
  const rootRef = useRef(null)
  const triggerRef = useRef(null)
  const listRef = useRef(null)
  const navMode = useRef('keyboard')
  const [open, setOpen] = useState(false)
  const [dropUp, setDropUp] = useState(false)
  const [active, setActive] = useState(0)
  const listboxId = `${a11y.id}-listbox`
  const selectedIndex = services.indexOf(value)
  const lastIndex = services.length - 1
  const hiddenClip = dropUp ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)'

  const close = useCallback(() => {
    setOpen(false)
    onTouch()
  }, [onTouch])

  const openList = () => {
    const rect = triggerRef.current.getBoundingClientRect()
    const below = window.innerHeight - rect.bottom
    setDropUp(below < 330 && rect.top > below)
    navMode.current = 'keyboard'
    setActive(selectedIndex > -1 ? selectedIndex : 0)
    setOpen(true)
  }

  const choose = (service) => {
    onChange(service)
    close()
    triggerRef.current?.focus()
  }

  useEffect(() => {
    if (!open) return undefined
    const handlePointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) close()
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [open, close])

  useEffect(() => {
    if (!open || navMode.current !== 'keyboard') return
    const list = listRef.current
    const item = list?.children[active]
    if (!item) return
    const top = item.offsetTop
    const bottom = top + item.offsetHeight
    if (top < list.scrollTop) list.scrollTop = top
    else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight
  }, [open, active])

  const handleKeyDown = (event) => {
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault()
        navMode.current = 'keyboard'
        if (open) setActive((index) => Math.min(index + 1, lastIndex))
        else openList()
        break
      case 'ArrowUp':
        event.preventDefault()
        navMode.current = 'keyboard'
        if (open) setActive((index) => Math.max(index - 1, 0))
        else openList()
        break
      case 'Home':
        if (open) {
          event.preventDefault()
          navMode.current = 'keyboard'
          setActive(0)
        }
        break
      case 'End':
        if (open) {
          event.preventDefault()
          navMode.current = 'keyboard'
          setActive(lastIndex)
        }
        break
      case 'Enter':
      case ' ':
        event.preventDefault()
        if (open) choose(services[active])
        else openList()
        break
      case 'Escape':
        if (open) {
          event.preventDefault()
          close()
        }
        break
      default:
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <button
        {...a11y}
        ref={triggerRef}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listboxId}
        aria-activedescendant={open ? `${listboxId}-${active}` : undefined}
        aria-required="true"
        onClick={() => (open ? close() : openList())}
        onKeyDown={handleKeyDown}
        onKeyUp={(event) => {
          if (event.key === ' ') event.preventDefault()
        }}
        onBlur={close}
        className="flex min-h-12 w-full items-center justify-between gap-4 py-2 text-start text-base outline-hidden sm:min-h-14 sm:text-lg"
      >
        <b className={`font-normal leading-7 ${value ? 'text-[#F1EADA]' : 'text-[#DCD0BE]/60'}`}>
          {value || 'اختر الخدمة المطلوبة'}
        </b>
        <motion.i
          aria-hidden="true"
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.35, ease }}
          className="block shrink-0 text-[#C8A387]"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.i>
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            ref={listRef}
            id={listboxId}
            role="listbox"
            aria-label="الخدمات المتاحة"
            onMouseDown={(event) => event.preventDefault()}
            initial={{ opacity: 0, clipPath: hiddenClip }}
            animate={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, clipPath: hiddenClip, transition: { duration: reducedMotion ? 0 : 0.2, ease: 'easeIn' } }}
            transition={{ duration: reducedMotion ? 0 : 0.38, ease }}
            className={`absolute inset-x-0 z-30 max-h-[min(19rem,50svh)] overflow-y-auto overscroll-contain rounded-[18px] border border-[#DCD0BE] bg-[#F1EADA] py-1 [scrollbar-color:#A37E63_transparent] [scrollbar-width:thin] ${
              dropUp ? 'bottom-full mb-2' : 'top-full mt-2'
            }`}
          >
            {services.map((service, index) => {
              const selected = service === value
              const highlighted = index === active
              const isLast = index === lastIndex

              return (
                <li
                  key={service}
                  id={`${listboxId}-${index}`}
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => {
                    navMode.current = 'mouse'
                    setActive(index)
                  }}
                  onClick={() => choose(service)}
                  className={`relative flex min-h-12 cursor-pointer items-center justify-between gap-3 px-5 py-3 text-base leading-6 transition-colors duration-150 motion-reduce:transition-none ${
                    highlighted ? 'bg-[#DCD0BE]' : ''
                  } ${selected ? 'font-semibold text-[#0F2C48]' : 'text-[#0F2C48]/85'} ${
                    isLast ? 'mt-1 border-t border-[#DCD0BE]' : ''
                  }`}
                >
                  {selected && <i aria-hidden="true" className="absolute inset-y-2 start-0 w-0.5 bg-[#A37E63]" />}
                  {service}
                  {selected && <Check aria-hidden="true" className="h-4 w-4 shrink-0 text-[#8A6449]" />}
                </li>
              )
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

const ContactLine = ({ href, label, value, ltr, icon: Icon, external }) => (
  <motion.a
    variants={rise}
    href={href}
    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    className="group relative flex items-center gap-4 border-t border-[#DCD0BE] py-5 outline-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2C48] sm:py-6"
  >
    <i
      aria-hidden="true"
      className="absolute inset-y-0 -inset-x-4 origin-right scale-x-0 bg-[#A37E63]/5 transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
    />

    <i
      aria-hidden="true"
      className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#A37E63]/45 text-[#0F2C48] transition-all duration-500 group-hover:scale-105 group-hover:border-[#0F2C48] group-hover:bg-[#0F2C48] group-hover:text-[#F1EADA] group-focus-visible:bg-[#0F2C48] group-focus-visible:text-[#F1EADA] motion-reduce:transition-none sm:h-14 sm:w-14"
    >
      <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
    </i>

    <div className="relative min-w-0 flex-1">
      <p className="text-sm font-medium text-[#805B43]">
        {label}
      </p>

      <p
        className="mt-1 whitespace-nowrap text-xl font-bold text-[#0F2C48] sm:text-2xl xl:text-[1.7rem]"
        style={headingFont}
      >
        {ltr ? <bdi dir="ltr">{value}</bdi> : value}
      </p>
    </div>
  </motion.a>
)

const MapFrame = () => {
  if (clinic.mapEmbedUrl) {
    return (
      <div>
        <div className="aspect-[4/3] w-full border border-[#DCD0BE] bg-[#F1EADA] sm:aspect-[16/9] lg:aspect-[4/3]">
          <iframe
            title="موقع العيادة على خرائط جوجل"
            src={clinic.mapEmbedUrl}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="h-full w-full border-0"
          />
        </div>
        {clinic.mapLink && (
          <a
            href={clinic.mapLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-medium text-[#0F2C48] underline decoration-[#A37E63] decoration-2 underline-offset-8 outline-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2C48]"
          >
            افتح الموقع في خرائط جوجل
          </a>
        )}
      </div>
    )
  }

  return (
    <div className="flex aspect-[4/3] w-full flex-col items-center justify-center gap-3 border border-dashed border-[#A37E63]/70 bg-[#F1EADA]/70 p-6 text-center sm:aspect-[16/9] lg:aspect-[4/3]">
      <i
        aria-hidden="true"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-[#A37E63] bg-[#F1EADA] text-[#8A6449]"
      >
        <MapPin className="h-5 w-5" />
      </i>
      <p className="text-base font-bold text-[#0F2C48]" style={headingFont}>
        موقع العيادة على الخريطة
      </p>
      <p className="max-w-xs text-sm leading-6 text-[#0F2C48]/70">
        مساحة مخصصة لخريطة جوجل، سيظهر الموقع الدقيق هنا فور إضافته.
      </p>
    </div>
  )
}

const PreparedPanel = ({ prepared, headingRef, onEdit }) => (
  <motion.div variants={stage} initial="hidden" whileInView="show" exit="exit" viewport={viewport}>
    <motion.div variants={rise}>
      <h3
        ref={headingRef}
        tabIndex={-1}
        className="text-3xl font-bold leading-tight text-[#F1EADA] outline-hidden sm:text-4xl"
        style={headingFont}
      >
        رسالتك جاهزة للإرسال
      </h3>
      <p className="mt-3 leading-8 text-[#DCD0BE]/85">
        جهّزنا لك رسالة مكتوبة مسبقًا على واتساب. إن لم يفتح التطبيق تلقائيًا، استخدم الزر أدناه، ثم اضغط إرسال داخل
        واتساب ليصل طلبك إلى العيادة.
      </p>
    </motion.div>

    <motion.div variants={rise} className="mt-8 border border-[#A37E63]/70 p-5">
      <p className="font-semibold text-[#F1EADA]">طلبك لم يُؤكَّد بعد</p>
      <p className="mt-2 text-sm leading-7 text-[#DCD0BE]/85">
        هذا طلب موعد وليس موعدًا مؤكدًا. يصبح موعدك مؤكدًا فقط بعد أن يردّ عليك فريق العيادة ويتفق معك على الوقت
        المناسب.
      </p>
    </motion.div>

    <motion.dl variants={rise} className="mt-8 divide-y divide-[#DCD0BE]/15 border-y border-[#DCD0BE]/15">
      {prepared.summary.map((item) => (
        <div key={item.label} className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
          <dt className="text-sm text-[#DCD0BE]/70">{item.label}</dt>
          <dd className="break-words font-medium leading-7 text-[#F1EADA]">
            {item.ltr ? <bdi dir="ltr">{item.value}</bdi> : item.value}
          </dd>
        </div>
      ))}
    </motion.dl>

    <motion.div variants={rise} className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
      <a
        href={prepared.url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#F1EADA] px-8 text-lg font-bold text-[#0F2C48] outline-hidden transition-colors duration-300 hover:bg-[#DCD0BE] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A387] motion-reduce:transition-none"
      >
        <FaWhatsapp aria-hidden="true" className="h-5 w-5" />
        افتح واتساب
      </a>
      <button
        type="button"
        onClick={onEdit}
        className="min-h-12 text-start font-medium text-[#DCD0BE] underline decoration-[#A37E63] decoration-2 underline-offset-8 outline-hidden transition-colors hover:text-[#F1EADA] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A387] motion-reduce:transition-none"
      >
        تعديل بيانات الطلب
      </button>
    </motion.div>
  </motion.div>
)

const Contact = () => {
  const location = useLocation()
  const reducedMotion = useReducedMotion()
  const [values, setValues] = useState(initialValues)
  const [touched, setTouched] = useState({})
  const [attempted, setAttempted] = useState(false)
  const [prepared, setPrepared] = useState(null)
  const [serviceFromSection, setServiceFromSection] = useState(false)
  const [focusTarget, setFocusTarget] = useState(null)
  const [limits] = useState(createDateLimits)
  const sheetRef = useRef(null)
  const formHeadingRef = useRef(null)
  const panelHeadingRef = useRef(null)
  const hasSubmitted = useRef(false)

  const errors = useMemo(() => validate(values, limits), [values, limits])

  const visibleError = (field) => (attempted || touched[field] ? errors[field] : undefined)

  const touch = useCallback((field) => {
    setTouched((current) => (current[field] ? current : { ...current, [field]: true }))
  }, [])

  const touchService = useCallback(() => touch('service'), [touch])

  const updateText = (field) => (event) => {
    const { value } = event.target
    setValues((current) => ({ ...current, [field]: value }))
  }

  const updatePhone = (event) => {
    const value = toLatinDigits(event.target.value).replace(/[^\d+\s()-]/g, '')
    setValues((current) => ({ ...current, phone: value }))
  }

  const selectService = (service) => {
    setValues((current) => ({ ...current, service }))
    setServiceFromSection(false)
  }

  useEffect(() => {
    const applyService = (detail) => {
      const matched = matchService(extractServiceName(detail) || readStoredService())
      if (!matched) return
      try {
        window.sessionStorage.removeItem('selectedDentalService')
      } catch (error) {
        console.warn('Session storage unavailable', error)
      }
      setValues((current) => ({ ...current, service: matched }))
      setServiceFromSection(true)
      setPrepared(null)
    }

    applyService(location.state?.selectedDentalService)

    const handleServiceSelected = (event) => applyService(event.detail)

    window.addEventListener('dental-service-selected', handleServiceSelected, true)
    return () => window.removeEventListener('dental-service-selected', handleServiceSelected, true)
  }, [location.key, location.state])

useEffect(() => {
  if (!focusTarget) return;

  const frame = requestAnimationFrame(() => {
    document.getElementById(`contact-${focusTarget}`)?.focus();
    setFocusTarget(null);
  });

  return () => cancelAnimationFrame(frame);
}, [focusTarget]);

  useEffect(() => {
    if (!prepared || !sheetRef.current) return
    if (sheetRef.current.getBoundingClientRect().top < 96) {
      sheetRef.current.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' })
    }
  }, [prepared, reducedMotion])

  useEffect(() => {
    if (!hasSubmitted.current) return undefined
    const target = prepared ? panelHeadingRef : formHeadingRef
    const timer = window.setTimeout(() => target.current?.focus({ preventScroll: true }), 480)
    return () => window.clearTimeout(timer)
  }, [prepared])

  const handleSubmit = (event) => {
    event.preventDefault()
    setAttempted(true)

    const firstInvalid = fieldOrder.find((field) => errors[field])
    if (firstInvalid) {
      setFocusTarget(firstInvalid)
      return
    }

    const request = buildRequest(values)
    hasSubmitted.current = true
    window.open(request.url, '_blank', 'noopener,noreferrer')
    setPrepared(request)
  }

  const dateHint =
    values.date && !errors.date ? formatArabicDate(values.date) : 'تاريخ مفضّل فقط، وسنؤكد الموعد معك.'

  const serviceHint = serviceFromSection
    ? 'اخترنا لك هذه الخدمة من قسم الخدمات، ويمكنك تغييرها.'
    : 'لست متأكدًا؟ اختر «استشارة عامة».'

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        dir="rtl"
        lang="ar"
        aria-labelledby="contact-heading"
        className="relative scroll-mt-20 overflow-x-clip bg-[#F1EADA] py-20 sm:py-28 lg:scroll-mt-24 lg:py-32"
        style={bodyFont}
      >
        <div className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-y-16 px-5 sm:px-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:gap-x-12 lg:gap-y-16 lg:px-12 xl:gap-x-20">
          <motion.div
            variants={stage}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="lg:col-span-5 lg:col-start-1 lg:row-start-1"
          >
            <motion.h2
              id="contact-heading"
              variants={rise}
              className="text-[2.75rem] leading-[1.2] text-[#0F2C48] sm:text-6xl xl:text-7xl"
              style={headingFont}
            >
              <strong className="flex items-center gap-5 font-extrabold">
                <small aria-hidden="true" dir="ltr" className="inline-block ml-3 align-middle text-sm font-bold tabular-nums text-brand-accent-dark sm:text-lg">10</small>
                موعدك
                <motion.i
                  aria-hidden="true"
                  variants={grow}
                  style={{ originX: 1 }}
                  className="mt-3 block h-0.5 flex-1 bg-[#A37E63] sm:mt-4"
                />
              </strong>
              <strong className="block font-extrabold">يبدأ من هنا</strong>
            </motion.h2>

            <motion.p variants={rise} className="mt-7 max-w-md text-base leading-8 text-[#0F2C48]/75 sm:text-lg sm:leading-9">
              نحن هنا للإجابة عن استفساراتك ومساعدتك في اختيار العناية المناسبة لابتسامتك.
            </motion.p>

            <div className="mt-10 grid border-b border-[#DCD0BE] sm:mt-12 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-1">
              <ContactLine
                href={`tel:${clinic.phone}`}
                label="اتصال مباشر"
                value={clinic.phoneDisplay}
                ltr
                icon={Phone}
              />
              <ContactLine
                href={`https://wa.me/${clinic.whatsapp}`}
                label="واتساب"
                value="راسلنا الآن"
                icon={FaWhatsapp}
                external
              />
            </div>
          </motion.div>

          <div
            ref={sheetRef}
            className="relative scroll-mt-24 rounded-[30px] bg-[#0F2C48] px-5 py-8 sm:rounded-[36px] sm:px-8 sm:py-10 lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1 xl:px-12 xl:py-12"
          >
            <Frame />

            <div className="relative">
              <AnimatePresence mode="wait">
                {prepared ? (
                  <PreparedPanel
                    key="prepared"
                    prepared={prepared}
                    headingRef={panelHeadingRef}
                    onEdit={() => setPrepared(null)}
                  />
                ) : (
                  <motion.form
                    key="form"
                    variants={stage}
                    initial="hidden"
                    whileInView="show"
                    exit="exit"
                    viewport={viewport}
                    onSubmit={handleSubmit}
                    noValidate
                    aria-labelledby="contact-form-heading"
                  >
                    <motion.header variants={rise}>
                      <h3
                        id="contact-form-heading"
                        ref={formHeadingRef}
                        tabIndex={-1}
                        className="text-3xl font-bold leading-tight text-[#F1EADA] outline-hidden sm:text-4xl"
                        style={headingFont}
                      >
                        طلب موعد
                      </h3>
                      <p className="mt-3 max-w-md leading-8 text-[#DCD0BE]/85">
                        املأ بياناتك الأساسية، وسنجهّز لك رسالة جاهزة تُرسلها إلى العيادة عبر واتساب.
                      </p>
                      <ol aria-label="مراحل الحجز" className="mt-8 grid grid-cols-3 gap-3 sm:gap-5">
                        {steps.map((step, index) => (
                          <li key={step} aria-current={index === 0 ? 'step' : undefined}>
                            <motion.i
                              aria-hidden="true"
                              variants={grow}
                              style={{ originX: 1 }}
                              className={`block h-0.5 ${index === 0 ? 'bg-[#A37E63]' : 'bg-[#DCD0BE]/20'}`}
                            />
                            <p
                              className={`mt-3 flex items-baseline gap-2 text-xs leading-5 sm:text-sm ${
                                index === 0 ? 'font-semibold text-[#F1EADA]' : 'text-[#DCD0BE]/70'
                              }`}
                            >
                              <small aria-hidden="true" className="tabular-nums text-[#C8A387]">
                                {index + 1}
                              </small>
                              {step}
                            </p>
                          </li>
                        ))}
                      </ol>
                    </motion.header>

                    <div className="mt-7 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      <Field name="name" label="الاسم الكامل" error={visibleError('name')}>
                        {(a11y) => (
                          <input
                            {...a11y}
                            type="text"
                            required
                            maxLength={80}
                            autoComplete="name"
                            placeholder="الاسم الأول واسم العائلة"
                            value={values.name}
                            onChange={updateText('name')}
                            onBlur={() => touch('name')}
                            className={`${controlBase} h-12 sm:h-14`}
                          />
                        )}
                      </Field>

                      <Field
                        name="phone"
                        label="رقم الهاتف"
                        error={visibleError('phone')}
                        hint="نستخدمه فقط للتواصل معك بشأن موعدك."
                      >
                        {(a11y) => (
                          <input
                            {...a11y}
                            type="tel"
                            dir="ltr"
                            required
                            maxLength={20}
                            inputMode="tel"
                            autoComplete="tel"
                            placeholder="05X XXX XXXX"
                            value={values.phone}
                            onChange={updatePhone}
                            onBlur={() => touch('phone')}
                            className={`${controlBase} h-12 text-right sm:h-14`}
                          />
                        )}
                      </Field>

                      <Field
                        name="service"
                        label="الخدمة المطلوبة"
                        error={visibleError('service')}
                        hint={serviceHint}
                        className="relative z-20 sm:col-span-2"
                      >
                        {(a11y) => (
                          <ServiceSelect
                            a11y={a11y}
                            value={values.service}
                            onChange={selectService}
                            onTouch={touchService}
                          />
                        )}
                      </Field>

                      <Field
                        name="date"
                        label="التاريخ المفضّل"
                        error={visibleError('date')}
                        hint={dateHint}
                        className="sm:col-span-2"
                      >
                        {(a11y) => (
                          <input
                            {...a11y}
                            type="date"
                            required
                            min={limits.min}
                            max={limits.max}
                            value={values.date}
                            onChange={updateText('date')}
                            onBlur={() => touch('date')}
                            className={`${controlBase} h-12 min-w-0 [color-scheme:dark] sm:h-14 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-70`}
                          />
                        )}
                      </Field>

                      <Field
                        name="notes"
                        label="ملاحظات إضافية"
                        optional
                        hint="يُرجى عدم كتابة معلومات طبية حساسة."
                        className="sm:col-span-2"
                        aside={
                          <small className="shrink-0 pt-0.5 text-xs tabular-nums text-[#DCD0BE]/70" dir="ltr">
                            {values.notes.length}/400
                          </small>
                        }
                      >
                        {(a11y) => (
                          <textarea
                            {...a11y}
                            rows={2}
                            maxLength={400}
                            value={values.notes}
                            onChange={updateText('notes')}
                            className={`${controlBase} min-h-20 resize-none py-2.5 leading-7`}
                          />
                        )}
                      </Field>
                    </div>

                    <motion.div variants={rise} className="mt-8">
                      <motion.button
                        type="submit"
                        initial="rest"
                        animate="rest"
                        whileHover="hover"
                        whileTap="tap"
                        variants={{ rest: { scale: 1 }, hover: { scale: 1 }, tap: { scale: 0.985 } }}
                        transition={{ duration: 0.2, ease }}
                        className="relative flex h-14 w-full items-center justify-between gap-8 overflow-hidden rounded-full bg-[#F1EADA] ps-7 pe-3 text-xl font-bold text-[#0F2C48] outline-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C8A387] sm:w-auto sm:min-w-80 sm:gap-14"
                        style={headingFont}
                      >
                        <motion.i
                          aria-hidden="true"
                          variants={{ rest: { scaleX: 0 }, hover: { scaleX: 1 }, tap: { scaleX: 1 } }}
                          transition={{ duration: 0.6, ease }}
                          style={{ originX: 1 }}
                          className="absolute inset-0 block bg-[#A37E63]"
                        />
                        <b className="relative font-bold">احجز موعدك</b>
                        <motion.i
                          aria-hidden="true"
                          variants={{ rest: { x: 0 }, hover: { x: -6 }, tap: { x: -10 } }}
                          transition={{ duration: 0.45, ease }}
                          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#0F2C48] text-[#F1EADA]"
                        >
                          <FaWhatsapp className="h-5 w-5" />
                        </motion.i>
                      </motion.button>

                      <p className="mt-6 border-s-2 border-[#A37E63] ps-4 text-sm leading-7 text-[#DCD0BE]/85">
                        <strong className="font-semibold text-[#F1EADA]">هذا طلب موعد وليس موعدًا مؤكدًا.</strong>{' '}
                        يتأكد موعدك بعد أن يردّ عليك فريق العيادة ويتفق معك على الوقت. عند الضغط على الزر سيفتح
                        واتساب برسالة جاهزة للإرسال.
                      </p>
                    </motion.div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>

          <motion.div
            variants={stage}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="lg:col-span-5 lg:col-start-1 lg:row-start-2"
          >
            <dl className="grid gap-8 border-t border-[#DCD0BE] pt-8 sm:grid-cols-2 sm:gap-10">
              <motion.div variants={rise}>
                <dt className="text-sm font-medium text-[#8A6449]">العيادة</dt>
                <dd className="mt-3 text-lg font-bold leading-8 text-[#0F2C48]" style={headingFont}>
                  {clinic.name}
                </dd>
                <dd className="mt-3 flex items-center gap-2 text-[#0F2C48]/75">
                  <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-[#8A6449]" />
                  {clinic.location}
                </dd>
              </motion.div>

              <motion.div variants={rise}>
                <dt className="text-sm font-medium text-[#8A6449]">ساعات الدوام</dt>
                {clinic.hours.length ? (
                  <dd className="mt-3">
                    <ul className="divide-y divide-[#DCD0BE]">
                      {clinic.hours.map((entry) => (
                        <li key={entry.days} className="flex items-center justify-between gap-4 py-2.5 text-[#0F2C48]">
                          <b className="font-medium">{entry.days}</b>
                          <bdi dir="ltr" className="text-[#0F2C48]/75">
                            {entry.time}
                          </bdi>
                        </li>
                      ))}
                    </ul>
                  </dd>
                ) : (
                  <dd className="mt-3 border border-dashed border-[#A37E63]/70 p-4 text-sm leading-7 text-[#0F2C48]/75">
                    سنضيف ساعات الدوام هنا قريبًا. للاتفاق على وقت مناسب، تواصل معنا هاتفيًا أو عبر واتساب.
                  </dd>
                )}
              </motion.div>
            </dl>

            <motion.div variants={rise} className="mt-10">
              <MapFrame />
            </motion.div>
          </motion.div>
        </div>
      </section>
    </MotionConfig>
  )
}

export default Contact