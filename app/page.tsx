import Image from "next/image";
import {
  ArrowRight,
  CalendarCheck,
  CircleDollarSign,
  Clock,
  Mail,
  MapPin,
  SquareX,
  type LucideIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { InstagramIcon, TikTokIcon } from "@/components/brand-icons";
import { Location } from "@/components/location";
import { Wordmark } from "@/components/wordmark";

const BOOKING_URL = "https://miyalashavenue.as.me/schedule/7e1b2b0e";

const services = [
  { name: "Classic Set", detail: "Soft, natural definition", price: "$95" },
  { name: "Hybrid Set", detail: "Classic and volume blend", price: "$100" },
  { name: "Volume Set", detail: "Full, lightweight volume", price: "$110" },
  { name: "Mega Volume", detail: "Maximum density and drama", price: "$120" },
  { name: "Wet Set", detail: "Textured, glossy finish", price: "$110" },
  { name: "Wispy Sets", detail: "Custom spikes and texture", price: "From $110" },
];

const policies: { icon: LucideIcon; title: string; body: ReactNode }[] = [
  {
    icon: CalendarCheck,
    title: "Appointments",
    body: (
      <>
        You must have <b>40% of lashes remaining</b> for a refill appointment. Anything less will be
        considered a <b>full set</b>.
      </>
    ),
  },
  {
    icon: CircleDollarSign,
    title: "Deposit",
    body: (
      <>
        A non-refundable <b>$25 deposit</b> is required to book. Remaining balance is <b>cash only</b>.{" "}
        <b>No refunds issued</b>.
      </>
    ),
  },
  {
    icon: Clock,
    title: "Late arrivals",
    body: (
      <>
        10-minute grace period allowed. <b>After 20 minutes</b>, appointment will be <b>cancelled</b> and a{" "}
        <b>$25 fee applies</b>.
      </>
    ),
  },
  {
    icon: SquareX,
    title: "Cancellation",
    body: (
      <>
        Cancel or reschedule at least <b>48 hours in advance</b>. Late cancellations or no-shows may result
        in a <b>$25 fee</b> or being banned from future bookings.
      </>
    ),
  },
];

const beforeAppointment: { body: ReactNode; dark: boolean }[] = [
  {
    body: (
      <>
        <b>Arrive</b> with <b>no eye makeup</b> or <b>heavy skincare products</b> applied on the day of your
        appointment.
      </>
    ),
    dark: false,
  },
  { body: <><b>Avoid caffeine</b> to relax and prevent fluttering eyelids.</>, dark: false },
  { body: <>Use the <b>washroom beforehand</b> before your service begins.</>, dark: false },
  { body: <>I do <b>NOT work over another lash tech&apos;s work.</b></>, dark: true },
  { body: <><b>Arrive</b> early to have the time to look for parking.</>, dark: true },
  {
    body: (
      <>
        Please contact me within <b>24 hours</b> if you experience any issues with your lashes.
      </>
    ),
    dark: true,
  },
];

const reminders = [
  { text: "Inform us if you have allergies", dark: true },
  { text: "No extra guests or pets allowed", dark: false },
  { text: "Remove your contact lenses", dark: false },
  { text: "Come with clean lashes", dark: true },
  { text: "Inform us if you feel sick", dark: true },
  { text: "Arrive on time", dark: false },
];

const contacts: { icon: ReactNode; label: string; href?: string }[] = [
  { icon: <MapPin className="h-6 w-6" />, label: "Saint Leonard, QC H1Z 4C6", href: "#location" },
  { icon: <InstagramIcon className="h-6 w-6" />, label: "@miyalashavenue", href: "https://instagram.com/miyalashavenue" },
  { icon: <Mail className="h-6 w-6" />, label: "miyalashavenue@outlook.com", href: "mailto:miyalashavenue@outlook.com" },
  { icon: <TikTokIcon className="h-5 w-5" />, label: "@spoily12", href: "https://www.tiktok.com/@spoily12" },
];

// Heavy uppercase line with a script word underneath, as in the booking graphics.
function SectionTitle({ top, script }: { top: string; script: string }) {
  return (
    <h2 className="text-center">
      <span className="font-display block text-4xl font-black uppercase leading-none sm:text-5xl">{top}</span>
      <span className="-mt-1 block font-script text-7xl leading-none sm:-mt-2 sm:text-8xl">{script}</span>
    </h2>
  );
}

function ArchPhoto({ priority = false, className = "" }: { priority?: boolean; className?: string }) {
  return (
    <div className={`relative aspect-[278/400] overflow-hidden rounded-t-full ${className}`}>
      <Image
        src="/sharmiya.png"
        alt="Sharmiya, lash artist and founder of Miya Lash Avenue"
        fill
        priority={priority}
        sizes="(min-width: 1024px) 380px, 70vw"
        className="object-cover"
      />
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="overflow-hidden bg-white text-black">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-black/10 bg-white/95 backdrop-blur-md">
        <nav className="mx-auto flex h-36 sm:h-48 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#top" aria-label="Miya Lash Avenue home">
            <Wordmark compact priority />
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a href="#services" className="transition-opacity hover:opacity-55">Services</a>
            <a href="#artist" className="transition-opacity hover:opacity-55">Artist</a>
            <a href="#policies" className="transition-opacity hover:opacity-55">Policies</a>
            <a href="#contact" className="transition-opacity hover:opacity-55">Contact</a>
          </div>
          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-black px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-black/75 sm:px-7"
          >
            Book Now
          </a>
        </nav>
      </header>

      <section id="top" className="relative flex min-h-[760px] items-center pt-36 sm:pt-48">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.2fr_.8fr] lg:py-28">
          <div>
            <p className="font-display mb-7 text-xs font-bold uppercase tracking-[0.35em]">Saint-Leonard, Montreal</p>
            <h1 className="logo-display max-w-3xl text-[4.5rem] leading-[0.78] sm:text-[6.5rem] lg:text-[8rem]">
              Your lashes,
              <span className="block">elevated.</span>
            </h1>
            <p className="mt-10 max-w-xl text-lg leading-8 text-black/65 sm:text-xl">
              Customized lash sets designed by Sharmiya to complement your eyes,
              your style, and the way you want to feel.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-3 rounded-full bg-black px-8 py-4 text-sm font-bold uppercase tracking-[0.13em] text-white transition-colors hover:bg-black/75"
              >
                Choose Appointment <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#artist" className="rounded-full border border-black px-8 py-4 text-sm font-bold uppercase tracking-[0.13em] transition-colors hover:bg-black hover:text-white">
                Meet Sharmiya
              </a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-[360px]">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-t-full bg-black" aria-hidden />
            <ArchPhoto priority className="border border-black/10" />
          </div>
        </div>
      </section>

      <section id="services" className="border-y border-black bg-[#fbfaf8] py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="mb-14 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-display text-xs font-bold uppercase tracking-[0.35em]">Choose your look</p>
              <h2 className="mt-2 font-script text-7xl leading-none sm:text-8xl">Services</h2>
            </div>
            <p className="max-w-md text-black/60">Full sets are customized at every appointment. A non-refundable $25 deposit is required to book.</p>
          </div>
          <div className="grid border-l border-t border-black sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <a
                key={service.name}
                href={BOOKING_URL}
                target="_blank"
                rel="noreferrer"
                className="group border-b border-r border-black bg-white p-7 transition-colors hover:bg-black hover:text-white sm:p-9"
              >
                <div className="flex items-start justify-between gap-6">
                  <div>
                    <h3 className="font-display text-lg font-extrabold uppercase">{service.name}</h3>
                    <p className="mt-2 text-sm opacity-60">{service.detail}</p>
                  </div>
                  <span className="shrink-0 text-lg font-semibold">{service.price}</span>
                </div>
                <span className="mt-10 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] opacity-0 transition-opacity group-hover:opacity-100">
                  Book service <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the artist */}
      <section id="artist" className="py-24 sm:py-32">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 md:grid-cols-[.75fr_1.25fr] md:gap-16">
          <ArchPhoto className="mx-auto w-full max-w-[340px]" />
          <div>
            <h2 className="font-display text-center text-4xl font-black uppercase sm:text-5xl md:text-left">Meet the artist</h2>
            <p className="mt-6 text-lg leading-8 tracking-wide text-black/80">
              Sharmiya has been doing lash extensions since 2023 and has 2 years of experience working in a
              salon environment. Passionate about helping every client feel confident and beautiful, she
              focuses on enhancing your natural beauty while creating a comfortable and welcoming
              experience. Using only the highest quality products, whether you prefer a subtle everyday look
              or a bold glamorous set, Sharmiya customizes each lash set to fit your personal style and leave
              you feeling your absolute best.
            </p>
          </div>
        </div>
      </section>

      <div id="policies" className="border-t border-black bg-[#fbfaf8]">
        {/* Booking policies */}
        <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <SectionTitle top="Booking" script="Policies" />
          <div className="mt-14 grid gap-12 text-center sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {policies.map(({ icon: Icon, title, body }) => (
              <div key={title}>
                <Icon className="mx-auto h-14 w-14" strokeWidth={2.2} aria-hidden />
                <h3 className="font-display mt-5 text-lg font-extrabold uppercase">{title}</h3>
                <p className="mt-3 text-lg leading-7 tracking-wide [&_b]:font-bold">{body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Before your lash appointment */}
        <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <SectionTitle top="Before your" script="Lash appointment" />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {beforeAppointment.map((item, index) => (
              <div
                key={index}
                className={`flex min-h-32 items-center justify-center border-2 border-black px-6 py-6 text-center text-lg leading-7 tracking-wide [&_b]:font-bold ${
                  item.dark ? "bg-black text-white" : "bg-white"
                }`}
              >
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Important reminder */}
        <section className="mx-auto max-w-5xl px-5 py-24 sm:px-8 sm:py-28">
          <SectionTitle top="Important" script="Reminder" />
          <div className="mt-14 grid gap-x-16 gap-y-6 sm:grid-cols-2">
            {reminders.map((item) => (
              <div
                key={item.text}
                className={`flex min-h-16 items-center justify-center border-2 border-black px-5 py-4 text-center text-lg tracking-wider ${
                  item.dark ? "bg-black text-white" : "bg-white"
                }`}
              >
                {item.text}
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Contact information */}
      <section id="contact" className="border-t border-black py-24 sm:py-32">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <SectionTitle top="Contact" script="Information" />
          <ul className="mt-14 grid gap-x-16 gap-y-10 sm:grid-cols-2">
            {contacts.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.href?.startsWith("http") ? "_blank" : undefined}
                  rel={item.href?.startsWith("http") ? "noreferrer" : undefined}
                  className="group flex items-center gap-4 text-lg tracking-wide sm:text-xl"
                >
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-black text-white transition-transform group-hover:scale-105">
                    {item.icon}
                  </span>
                  <span className="break-all group-hover:underline sm:break-normal">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Thank you / book */}
      <section className="border-t border-black bg-[#fbfaf8] py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 md:grid-cols-[1.3fr_.7fr]">
          <div className="text-center">
            <p className="font-script text-8xl leading-none sm:text-9xl">Thank you</p>
            <p className="font-display mt-2 text-2xl font-black uppercase tracking-[0.12em] sm:text-3xl">
              For booking with me!
            </p>
            <p className="mt-8 text-lg uppercase tracking-wide">
              Tag us to get featured
              <span className="block">#MIYALASHAVENUE</span>
            </p>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-3 rounded-full bg-black px-9 py-4 text-sm font-bold uppercase tracking-[0.14em] text-white hover:bg-black/75"
            >
              Begin Booking <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          {/* Phone frame */}
          <div className="mx-auto w-full max-w-[260px] rotate-3 rounded-[2.5rem] bg-[#222] p-3 shadow-2xl">
            <div className="relative aspect-[9/17] overflow-hidden rounded-[2rem]">
              <Image src="/sharmiya.png" alt="" fill sizes="300px" className="origin-bottom scale-[1.3] object-cover" />
              <div className="absolute left-1/2 top-0 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-[#222]" aria-hidden />
            </div>
          </div>
        </div>
      </section>

      <Location />

      <footer className="bg-black px-5 py-8 text-center text-xs uppercase tracking-[0.18em] text-white/55">
        © {new Date().getFullYear()} Miya Lash Avenue · Saint-Leonard, Montreal
      </footer>
    </main>
  );
}
