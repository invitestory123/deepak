import { CalendarPlus, Clock, MapPin, Navigation, Sparkles, HeartHandshake } from "lucide-react";
import { motion } from "framer-motion";
import { wedding } from "./data";
import { Reveal, Ornament } from "./Reveal";

function icsStamp(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
}

function addToCalendar() {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Invite//EN",
    "BEGIN:VEVENT",
    `UID:marriage-${Date.now()}@wedding`,
    `DTSTAMP:${icsStamp(new Date().toISOString())}`,
    `DTSTART:${icsStamp(wedding.events[0].iso)}`,
    `DTEND:${icsStamp(wedding.events[0].endIso)}`,
    `SUMMARY:${wedding.groom.name} & ${wedding.bride.name} — Marriage Ceremony`,
    `LOCATION:${wedding.events[0].venueName}, ${wedding.events[0].address}`,
    "DESCRIPTION:Auspicious wedding ceremony of Deepak & Monalisa at Ram Mandir, Bhubaneswar.",
    "END:VEVENT",
    "BEGIN:VEVENT",
    `UID:reception-${Date.now()}@wedding`,
    `DTSTAMP:${icsStamp(new Date().toISOString())}`,
    `DTSTART:${icsStamp(wedding.events[1].iso)}`,
    `DTEND:${icsStamp(wedding.events[1].endIso)}`,
    `SUMMARY:${wedding.groom.name} & ${wedding.bride.name} — Wedding Reception`,
    `LOCATION:${wedding.events[1].venueName}, ${wedding.events[1].address}`,
    "DESCRIPTION:Celebration and dinner reception of Deepak & Monalisa at Abhishek Resort, Bhubaneswar.",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = "deepak-monalisa-wedding.ics";
  a.click();
  URL.revokeObjectURL(url);
}

export function EventDetails() {
  return (
    <section className="relative px-5 py-20">
      <div className="mx-auto max-w-md">
        <Reveal className="text-center">
          <Ornament label="When & Where" />
          <h2 className="text-primary mt-5 text-4xl font-light">The celebrations</h2>
        </Reveal>

        {/* Date Banner */}
        <Reveal delay={0.1}>
          <div className="border-gold/30 bg-card shadow-luxe mt-8 overflow-hidden rounded-[2rem] border">
            <div className="from-primary to-emerald-ink bg-gradient-to-br px-6 py-7 text-center">
              <p className="text-gold/80 text-[0.6rem] tracking-[0.45em] uppercase">
                Save the date
              </p>
              <p className="text-ivory font-display mt-2 text-6xl font-light">13</p>
              <p className="text-ivory/90 text-sm tracking-[0.35em] uppercase font-medium">
                December 2026
              </p>
              <p className="text-gold/75 text-[0.65rem] tracking-[0.25em] uppercase mt-1">
                Sunday · Bhubaneswar, Odisha
              </p>
            </div>

            <div className="px-6 py-5">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={addToCalendar}
                className="from-primary to-emerald-ink text-ivory shadow-gold flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r py-3.5 text-xs tracking-[0.3em] uppercase"
              >
                <CalendarPlus className="h-4 w-4" />
                Add to calendar
              </motion.button>
            </div>
          </div>
        </Reveal>

        {/* Event 1: Marriage */}
        <Reveal delay={0.14}>
          <div className="border-gold/30 bg-card shadow-luxe mt-6 overflow-hidden rounded-[2rem] border">
            <div className="border-b border-gold/15 bg-secondary/50 px-6 py-4 flex items-center justify-between">
              <span className="text-gold text-[0.6rem] tracking-[0.35em] uppercase font-medium">
                The Sacred Vows
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[0.65rem] tracking-wider text-primary uppercase">
                <Sparkles className="h-3 w-3 text-gold" />
                Marriage
              </span>
            </div>

            <div className="divide-gold/15 divide-y">
              <div className="flex items-center gap-4 px-6 py-4">
                <span className="bg-secondary text-primary grid h-10 w-10 shrink-0 place-items-center rounded-full">
                  <Clock className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-muted-foreground text-[0.6rem] tracking-[0.3em] uppercase">
                    Auspicious Timing
                  </p>
                  <p className="text-foreground text-sm font-medium">10:30 AM – 1:36 PM</p>
                </div>
              </div>

              <div className="flex items-start gap-4 px-6 py-4">
                <span className="bg-secondary text-primary grid h-10 w-10 shrink-0 place-items-center rounded-full mt-0.5">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-muted-foreground text-[0.6rem] tracking-[0.3em] uppercase">
                    Venue
                  </p>
                  <p className="text-foreground text-sm font-medium">Ram Mandir</p>
                  <p className="text-muted-foreground mt-0.5 text-xs">
                    Janpath Rd, Bhubaneswar, Odisha 751001
                  </p>
                </div>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2">
              <motion.a
                whileTap={{ scale: 0.97 }}
                href={wedding.events[0].mapUrl}
                target="_blank"
                rel="noreferrer"
                className="border-gold/50 text-primary hover:bg-secondary flex w-full items-center justify-center gap-2 rounded-full border py-3 text-xs tracking-[0.25em] uppercase transition-colors"
              >
                <Navigation className="h-4 w-4" />
                Directions to Ram Mandir
              </motion.a>
            </div>
          </div>
        </Reveal>

        {/* Event 2: Reception */}
        <Reveal delay={0.18}>
          <div className="border-gold/30 bg-card shadow-luxe mt-6 overflow-hidden rounded-[2rem] border">
            <div className="border-b border-gold/15 bg-secondary/50 px-6 py-4 flex items-center justify-between">
              <span className="text-gold text-[0.6rem] tracking-[0.35em] uppercase font-medium">
                Evening Celebration
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[0.65rem] tracking-wider text-primary uppercase">
                <HeartHandshake className="h-3 w-3 text-gold" />
                Reception
              </span>
            </div>

            <div className="relative">
              <img
                src="https://media.invitestory.in/kerala-sands/images/map-preview.jpg"
                alt="Abhishek Resort"
                loading="lazy"
                width={1024}
                height={768}
                className="h-44 w-full object-cover"
              />
              <div className="from-card absolute inset-0 bg-gradient-to-t via-transparent to-transparent" />
            </div>

            <div className="divide-gold/15 divide-y">
              <div className="flex items-center gap-4 px-6 py-4">
                <span className="bg-secondary text-primary grid h-10 w-10 shrink-0 place-items-center rounded-full">
                  <Clock className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-muted-foreground text-[0.6rem] tracking-[0.3em] uppercase">
                    Reception Time
                  </p>
                  <p className="text-foreground text-sm font-medium">7:00 PM onwards</p>
                </div>
              </div>

              <div className="flex items-start gap-4 px-6 py-4">
                <span className="bg-secondary text-primary grid h-10 w-10 shrink-0 place-items-center rounded-full mt-0.5">
                  <MapPin className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-muted-foreground text-[0.6rem] tracking-[0.3em] uppercase">
                    Venue
                  </p>
                  <p className="text-foreground text-sm font-medium">Abhishek Resort</p>
                  <p className="text-muted-foreground mt-0.5 text-xs">
                    Plot no 301, Badadhanpur, Bhubaneswar, Odisha 751002
                  </p>
                </div>
              </div>
            </div>

            <div className="px-6 pb-6 pt-2">
              <motion.a
                whileTap={{ scale: 0.97 }}
                href={wedding.events[1].mapUrl}
                target="_blank"
                rel="noreferrer"
                className="from-primary to-emerald-ink text-ivory shadow-gold flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r py-3.5 text-xs tracking-[0.25em] uppercase transition-transform"
              >
                <Navigation className="h-4 w-4" />
                Directions to Abhishek Resort
              </motion.a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
