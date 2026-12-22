import {
  ArrowRight, Bell, Boxes, Building2, CalendarCheck, CalendarDays, CalendarOff, Check, ChevronDown, ClipboardList, Clock3,
  Contact, CreditCard, DoorOpen, Dumbbell, Gift, Globe, House, KeyRound, LayoutGrid, LockKeyhole, MessageCircle,
  MessageSquareWarning, PanelLeftClose, QrCode, Receipt, ShieldCheck, Sun, Target, Trophy, User, UserCog, UserMinus, UserRoundPlus,
  UsersRound, Wallet, X, ChartNoAxesColumn, type LucideIcon,
} from 'lucide-react';
import type {ReactNode} from 'react';
import {BrandMark} from '@/components/icons';
import type {SectionsCopy} from '@/content/sections';

type UI = SectionsCopy['s03']['ui'];

/** A highlightable area of the illustrative UI, numbered to match the anatomy notes. */
function Region({n, className, children}: {n: number; className?: string; children: ReactNode}) {
  return <div className={`ui-region ${className ?? ''}`} data-region={n}><span className="ui-marker">{n}</span>{children}</div>;
}

function Ring({share, children}: {share: number; children?: ReactNode}) {
  return <span className="ui-ring">
    <svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="27"/><circle className="ui-ring-fill" cx="32" cy="32" r="27" pathLength="100" strokeDasharray={`${share} 100`}/></svg>
    <span>{children}</span>
  </span>;
}

export function MemberScreen({ui}: {ui: UI['member']}) {
  const tabIcons: LucideIcon[] = [House, CalendarDays, QrCode, Dumbbell, User];
  return <div className="ui ui-member">
    <div className="ui-status"><span>18:02</span><span className="ui-status-icons"><i/><i/><i/></span></div>
    <header className="ui-m-head"><strong>{ui.today}</strong><span><Bell/></span><span><MessageCircle/></span><span><LayoutGrid/></span></header>
    <Region n={1} className="ui-m-hero">
      <svg className="ui-m-chevrons" viewBox="0 0 120 120"><path d="M8 118 60 14l52 104M26 118 60 50l34 68M44 118 60 86l16 32"/></svg>
      <div className="ui-m-hero-top">
        <div><p className="ui-m-kicker">{ui.next}</p><strong>{ui.className}</strong><p className="ui-m-meta">{ui.classMeta}</p></div>
        <Ring share={33}><b>1/3</b><small>{ui.week}</small></Ring>
      </div>
      <p className="ui-m-chips"><span><ShieldCheck/>{ui.access}</span><span><Dumbbell/>{ui.training}</span></p>
      <p className="ui-m-actions"><span className="is-main"><QrCode/>{ui.pass}</span><span>{ui.book}</span></p>
    </Region>
    <Region n={2} className="ui-m-card">
      <p className="ui-m-card-title">{ui.appointment}</p>
      <div className="ui-m-row"><span className="ui-m-plate is-violet"><UserCog/></span><span><b>{ui.appointmentName}</b><small>{ui.appointmentMeta}</small></span><em>{ui.confirmed}</em></div>
    </Region>
    <div className="ui-m-card">
      <p className="ui-m-card-title">{ui.bookings}</p>
      {ui.bookingList.map(([name, when], i) => <div key={name} className="ui-m-row"><span className={`ui-m-plate ${i ? 'is-mint' : 'is-amber'}`}>{i ? <CalendarDays/> : <Clock3/>}</span><span><b>{name}</b><small>{when}</small></span></div>)}
    </div>
    <Region n={3} className="ui-tabbar">
      {ui.tabs.map((t, i) => { const I = tabIcons[i]; return <span key={t} className={i === 0 ? 'ui-tab on' : 'ui-tab'}><I/>{t}</span>; })}
    </Region>
  </div>;
}

function Shell({shell, nav, icons, className, children}: {shell: UI['shell']; nav: string[]; icons: LucideIcon[]; className: string; children: ReactNode}) {
  return <div className={`ui ui-desktop ${className}`}>
    <div className="ui-side">
      <div className="ui-side-brand"><span><BrandMark/></span><p><b>AUREON</b><small>{shell.tagline}</small></p></div>
      <div className="ui-side-product"><span><Building2/></span><p><small>{shell.product}</small><b>Gestionale</b></p><PanelLeftClose/></div>
      <div className="ui-nav">{nav.map((label, i) => { const I = icons[i]; return <span key={label} className={i === 0 ? 'on' : undefined}><I/><em>{label}</em></span>; })}</div>
      <div className="ui-side-status"><i/><p><b>{shell.status}</b><small>{shell.statusNote}</small></p></div>
    </div>
    <div className="ui-main">
      <header className="ui-topbar">
        <span className="ui-topbar-mark"><BrandMark/></span>
        <p><small>AUREON OS</small><b>Gestionale</b></p>
        <span className="ui-switch"><i><Sun/></i></span>
        <span className="ui-select"><Globe/>{shell.language}<ChevronDown/></span>
        <span className="ui-bell"><Bell/><i/></span>
        <span className="ui-avatar"><User/></span>
      </header>
      <div className="ui-page">{children}</div>
    </div>
  </div>;
}

/** Entries per hour, 07 to 21, as a share of the busiest hour; hours still to come stay at the baseline. */
const RHYTHM = [72, 100, 64, 40, 30, 46, 58, 34, 28, 44, 70, 86, 0, 0, 0];
const NOW_BAR = 11;

export function DeskScreen({ui, shell}: {ui: UI['desk']; shell: UI['shell']}) {
  const icons = [ChartNoAxesColumn, UsersRound, CreditCard, Contact, Wallet, DoorOpen, CalendarDays, ClipboardList, Trophy, Receipt, CalendarOff];
  const queueIcons = [Gift, UserRoundPlus, KeyRound, CalendarCheck];
  const counts = [1, 1, 1, 2];
  return <Shell shell={shell} nav={ui.nav} icons={icons} className="ui-desk">
    <section className="ui-hero ui-desk-hero">
      <div className="ui-desk-club">
        <p className="ui-kicker"><i className="ui-live"/>{ui.kicker}</p>
        <h4>{ui.club}</h4>
        <p>{ui.shift}</p><p>{ui.hours}</p>
      </div>
      <Region n={1} className="ui-desk-queue">
        <p className="ui-kicker">{ui.waiting}</p>
        <p className="ui-figure"><b>5</b><span>{ui.waitingText}</span></p>
        <p className="ui-chips">{ui.queues.map((q, i) => { const I = queueIcons[i]; return <span key={q}><I/>{q}<em>{counts[i]}</em></span>; })}</p>
        <span className="ui-go">{ui.go}<ArrowRight/></span>
      </Region>
      <Region n={2} className="ui-desk-door">
        <p className="ui-door-head"><DoorOpen/>{ui.door}</p>
        <ul>{ui.doorRows.map(([time, who], i) => <li key={time} className={i === 3 ? 'is-refused' : undefined}><time>{time}</time><span>{who}</span>{i === 3 ? <X/> : <Check/>}</li>)}</ul>
        <span className="ui-link">{ui.doorOpen}<ArrowRight/></span>
      </Region>
    </section>
    <section className="ui-hero ui-stage">
      <div className="ui-goals">
        <Ring share={67}><Target/></Ring>
        <div><p className="ui-kicker">{ui.goals}</p><h4>{ui.goalsTitle}</h4><p>{ui.goalsText}</p></div>
        <span className="ui-pace">{ui.pace}</span>
      </div>
      <div className="ui-rhythm">
        <p className="ui-kicker">{ui.rhythm}</p>
        <div className="ui-bars">{RHYTHM.map((h, i) => <i key={i} className={i === NOW_BAR ? 'is-now' : undefined} style={{height: `${Math.max(h, 5)}%`}}/>)}</div>
        <p className="ui-axis"><span>7</span><span>14</span><span>21</span></p>
        <p className="ui-note">{ui.rhythmNote}</p>
      </div>
    </section>
    <Region n={3} className="ui-panel ui-work">
      <header><div><p className="ui-kicker">{ui.work}</p><h4>{ui.workTitle}</h4></div><span className="ui-badge">{ui.workBadge}</span></header>
      <div className="ui-tabs">{ui.queues.map((q, i) => { const I = queueIcons[i]; return <span key={q} className={i === 3 ? 'on' : undefined}><i><I/></i><b>{q}</b><em>{counts[i]}</em></span>; })}</div>
      <article className="ui-lead">
        <span className="ui-avatar"><User/></span>
        <p className="ui-lead-who"><small>{ui.whoKind}</small><b>{ui.who}</b></p>
        <span className="ui-when">{ui.when}</span>
        <p className="ui-lead-head"><small>{ui.next}</small><b>{ui.headline}</b></p>
        <dl>{ui.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <p className="ui-actions"><span className="is-main"><Check/>{ui.accept}</span><span><X/>{ui.refuse}</span></p>
      </article>
      <p className="ui-then"><small>{ui.then}</small><b>{ui.thenRow[0]}</b><span>{ui.thenRow[1]}</span></p>
    </Region>
  </Shell>;
}

/** Shares of the register by state. They only shape the bar, so no value is printed. */
const SEGMENTS = [68, 14, 7, 11];

export function ManagerScreen({ui, shell}: {ui: UI['manager']; shell: UI['shell']}) {
  const icons = [ChartNoAxesColumn, UsersRound, UserMinus, CreditCard, UserCog, Receipt, Boxes, ClipboardList, CalendarDays, LockKeyhole, MessageSquareWarning];
  const queueIcons = [CalendarOff, ShieldCheck];
  return <Shell shell={shell} nav={ui.nav} icons={icons} className="ui-manager">
    <section className="ui-hero ui-month">
      <Region n={1} className="ui-verdict">
        <p className="ui-kicker">{ui.kicker}</p>
        <h4>{ui.title}</h4>
        <p className="ui-versus">{ui.versus}</p>
        <div className="ui-rail"><i/><u className="is-last"/><u className="is-goal"/></div>
        <ul className="ui-legend">{ui.legend.map((l, i) => <li key={l}><i className={['is-taken', 'is-last', 'is-goal'][i]}/>{l}</li>)}</ul>
        <p className="ui-note">{ui.means}</p>
      </Region>
      <Region n={2} className="ui-decide">
        <p className="ui-kicker">{ui.decide}</p>
        <div className="ui-decide-lead"><span><MessageSquareWarning/></span><p><b>{ui.lead}</b><small>{ui.leadNote}</small></p><span className="ui-go">{ui.leadGo}<ArrowRight/></span></div>
        <ul>{ui.queue.map(([title, note], i) => { const I = queueIcons[i]; return <li key={title}><I/><p><b>{title}</b><small>{note}</small></p><ArrowRight/></li>; })}</ul>
      </Region>
    </section>
    <div className="ui-split">
      <Region n={3} className="ui-panel ui-club">
        <p className="ui-kicker">{ui.club}</p><h4>{ui.clubTitle}</h4>
        <div className="ui-segments">{SEGMENTS.map((w, i) => <i key={i} className={`s${i}`} style={{flexGrow: w}}/>)}</div>
        <ul className="ui-legend">{ui.segments.map((l, i) => <li key={l}><i className={`s${i}`}/>{l}</li>)}</ul>
        <p className="ui-kicker">{ui.trend}</p>
        <div className="ui-trend">
          <svg viewBox="0 0 300 80" preserveAspectRatio="none"><path className="ui-area" d="M0 62 27 58 55 60 82 51 109 47 136 49 164 40 191 36 218 38 245 27 273 22 300 16V80H0Z"/><path className="ui-line" d="M0 62 27 58 55 60 82 51 109 47 136 49 164 40 191 36 218 38 245 27 273 22 300 16"/></svg>
          <i/>
        </div>
        <p className="ui-axis"><span>{ui.trendFrom}</span><span>{ui.trendTo}</span></p>
      </Region>
      <div className="ui-panel ui-presence">
        <p className="ui-kicker">{ui.presence}</p><h4>{ui.presenceTitle}</h4>
        <ul className="ui-zones">{ui.zones.map((z, i) => <li key={z}><p>{z}</p><span><i style={{width: `${[64, 38, 82][i]}%`}}/></span></li>)}</ul>
        <p className="ui-note">{ui.zonesNote}</p>
      </div>
    </div>
  </Shell>;
}
