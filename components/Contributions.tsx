"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import styles from "./Contributions.module.css";

type Day = { date: string; count: number; level: number };
const month = new Intl.DateTimeFormat("en", { month: "short", timeZone: "UTC" });
const fullDate = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

function describe(day: Day) {
  return `${day.count} contribution${day.count === 1 ? "" : "s"} on ${fullDate.format(new Date(day.date))}`;
}

export default function Contributions() {
  const [days, setDays] = useState<Day[] | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const scroll = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/contributions", { signal: controller.signal })
      .then(response => response.ok ? response.json() : [])
      .then(setDays)
      .catch(() => { if (!controller.signal.aborted) setDays([]); });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (scroll.current) scroll.current.scrollLeft = scroll.current.scrollWidth;
  }, [days]);

  const offset = days?.length ? new Date(days[0].date).getUTCDay() : 0;
  const weeks = Math.ceil(((days?.length ?? 0) + offset) / 7);
  const total = days?.reduce((sum, day) => sum + day.count, 0);

  return (
    <section className={styles.section} aria-labelledby="github-title">
      <span className={styles.entry} data-beam-node="calendar" aria-hidden="true" />
      <span className={styles.leftTop} data-beam-node="" aria-hidden="true" />
      <span className={styles.leftBottom} data-beam-node="" aria-hidden="true" />
      <span className={styles.exit} data-beam-node="" aria-hidden="true" />
      <div className={styles.header}>
        <h2 id="github-title">GitHub contributions</h2>
        <a href="https://github.com/rijanaryal" target="_blank" rel="noreferrer">
          <Github size={18} /> @rijanaryal <ArrowUpRight size={16} />
        </a>
      </div>
      <div className={styles.panel}>
        {days?.length ? <>
          <p>{total} contributions in the last year</p>
          <div className={styles.scroll} ref={scroll}>
            <div className={styles.grid} style={{ gridTemplateColumns: `34px repeat(${weeks}, 1fr)` }}>
              {["Mon", "Wed", "Fri"].map((label, i) =>
                <span key={label} className={styles.weekday} style={{ gridRow: 3 + i * 2 }}>{label}</span>
              )}
              {days.map((day, i) => {
                const column = Math.floor((i + offset) / 7) + 2;
                const weekday = (i + offset) % 7;
                const date = new Date(day.date);
                const label = weekday === 0 && date.getUTCDate() <= 7 && column < weeks;
                return (
                  <button key={day.date} type="button" aria-label={describe(day)}
                    data-month={label ? month.format(date) : undefined}
                    className={styles.cell} data-level={day.level}
                    style={{ gridColumn: column, gridRow: weekday + 2 }}
                    tabIndex={i === (selected ?? days.length - 1) ? 0 : -1}
                    onMouseEnter={() => setSelected(i)} onFocus={() => setSelected(i)}
                    onClick={() => setSelected(i)}
                    onKeyDown={event => {
                      const step = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 }[event.key];
                      if (!step) return;
                      event.preventDefault();
                      event.currentTarget.parentElement?.querySelectorAll("button")[i + step]?.focus();
                    }}
                  />
                );
              })}
            </div>
          </div>
          <div className={styles.meta}>
            <output>{describe(days[selected ?? days.length - 1])}</output>
            <div>Less {[0, 1, 2, 3, 4].map(level =>
              <i key={level} className={styles.cell} data-level={level} />)} More</div>
          </div>
        </> : <p role="status">{days ? "Activity unavailable. Visit @rijanaryal on GitHub to see contributions." : "Loading GitHub activity…"}</p>}
      </div>
    </section>
  );
}
