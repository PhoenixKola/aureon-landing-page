import type {Locale} from '@/content/dictionary';

/*
 * Copy for homepage sections 02–04. Product nouns (Entries, Till, Closures, Staff, Cash report,
 * "Renewals to verify", "Shift uncovered tomorrow", …) are taken from the approved Aureon mockups
 * (apps/mockups: components/gestionale/nav.tsx, i18n/dictionaries.ts, components/shared/app-shell.tsx).
 * Every interface scene is illustrative: no people, figures, IDs or live data.
 */

export type RoleId = 'member' | 'desk' | 'manager';
export type StationIcon = 'entry' | 'schedule' | 'team' | 'overview';

export interface Station { icon: StationIcon; title: string; text: string; who: string[] }
export interface Callout { title: string; text: string }
export interface ProductRole {
  id: RoleId; tab: string; hint: string; eyebrow: string; title: string; text: string;
  callouts: [Callout, Callout, Callout];
}
export interface Moment { time: string; title: string; origin: RoleId; lanes: Record<RoleId, string | null> }


export type DetailId = 'member' | 'schedule' | 'desk' | 'radio';
export interface Detail {
  id: DetailId; title: string; body: string; points: [string, string, string]; caption: string;
  card: {label: string; rows: [string, string][]};
}

export interface SectionsCopy {
  s02: {
    kicker: string; title: [string, string]; lead: string;
    imageAlt: string; imageLabel: string; imageNote: string;
    pathLabel: string; stations: [Station, Station, Station, Station]; note: string;
  };
  s03: {
    kicker: string; title: string; lead: string; disclosure: string; selector: string; anatomy: string;
    roles: [ProductRole, ProductRole, ProductRole];
    ui: {
      shell: { tagline: string; product: string; language: string; status: string; statusNote: string };
      member: { today: string; next: string; className: string; classMeta: string; week: string; access: string; training: string; pass: string; book: string; appointment: string; appointmentName: string; appointmentMeta: string; confirmed: string; bookings: string; bookingList: [string, string][]; tabs: [string, string, string, string, string] };
      desk: {
        nav: string[]; kicker: string; club: string; shift: string; hours: string;
        waiting: string; waitingText: string; queues: [string, string, string, string]; go: string;
        door: string; doorRows: [string, string][]; doorOpen: string;
        goals: string; goalsTitle: string; goalsText: string; pace: string; rhythm: string; rhythmNote: string;
        work: string; workTitle: string; workBadge: string; who: string; whoKind: string; when: string;
        next: string; headline: string; facts: [string, string][]; accept: string; refuse: string; then: string; thenRow: [string, string];
      };
      manager: {
        nav: string[]; kicker: string; title: string; versus: string; legend: [string, string, string]; means: string;
        decide: string; lead: string; leadNote: string; leadGo: string; queue: [string, string][];
        club: string; clubTitle: string; segments: [string, string, string, string]; trend: string; trendFrom: string; trendTo: string;
        presence: string; presenceTitle: string; zones: [string, string, string]; zonesNote: string;
      };
    };
  };
  s04: {
    kicker: string; title: string; lead: string; lanes: Record<RoleId, string>;
    stepLabel: string; prev: string; next: string; starts: string; inView: string; note: string;
    moments: [Moment, Moment, Moment, Moment, Moment];
    outro: string; outroLink: string;
  };
  s05: { kicker: string; title: string; lead: string; note: string; items: [Detail, Detail, Detail, Detail] };
  s06: {
    kicker: string; title: [string, string]; bodyWithApp: string; bodyNoApp: string;
    explore: string; openApp: string; previewNote: string; revisit: string; revisitLinks: [string, string][]; caption: string;
  };
  footer: { platform: string; language: string; tagline: string };
}

export const sections: Record<Locale, SectionsCopy> = {
  en: {
    s02: {
      kicker: 'ONE COHERENT SYSTEM',
      title: ['A gym is more', 'than its equipment.'],
      lead: 'Every visit crosses a door, a timetable, a team and a set of decisions. Aureon connects those moments, and each person works from the view built for their job.',
      imageAlt: 'Close-up of a loaded barbell resting in a power rack, with the Aureon chevron lit on a timber wall behind it.',
      imageLabel: 'THE FLOOR',
      imageNote: 'Where every visit starts',
      pathLabel: 'From the training floor to the office',
      stations: [
        {icon: 'entry', title: 'Entries', text: 'Arrivals are recorded at the front desk, next to the member’s record and membership.', who: ['Member', 'Reception']},
        {icon: 'schedule', title: 'Classes & agenda', text: 'Classes, the course timetable and trainer appointments share one calendar.', who: ['Course coordinator', 'Personal trainer']},
        {icon: 'team', title: 'Team', text: 'Shifts, tasks and leave keep the people running the club in step.', who: ['Reception', 'Coordinators']},
        {icon: 'overview', title: 'Management', text: 'Memberships, staff, till closures and complaints come together in the manager’s overview.', who: ['Manager']},
      ],
      note: 'Modules and roles as defined in the current Aureon product.',
    },
    s03: {
      kicker: 'THE PLATFORM IN CONTEXT',
      title: 'Different roles. One connected picture.',
      lead: 'Pick a perspective. The same club looks different from the member’s phone, the front desk and the manager’s office.',
      disclosure: 'Representative concept based on the Aureon product structure. No live data.',
      selector: 'Choose a perspective',
      anatomy: 'What you’re looking at',
      roles: [
        {id: 'member', tab: 'Member', hint: 'In the app', eyebrow: 'MEMBER EXPERIENCE', title: 'Your training, within reach.', text: 'Classes, bookings, trainer appointments and progress, organised around one member’s week.',
          callouts: [{title: 'What’s next', text: 'The next booked class opens the day, with the club card one tap away.'}, {title: 'Trainer appointment', text: 'Personal-trainer time sits beside the class bookings.'}, {title: 'Member sections', text: 'Today, Agenda, Card, Training and Profile, the member’s own navigation.'}]},
        {id: 'desk', tab: 'Front desk', hint: 'At reception', eyebrow: 'FRONT DESK', title: 'The details that shape a welcome.', text: 'Who is waiting, who just came in and what to answer next: the desk’s day in one view.',
          callouts: [{title: 'What’s waiting', text: 'Rewards, guests, credentials and appointments gather in one queue.'}, {title: 'Entries', text: 'Each arrival is recorded as it happens, including anyone refused.'}, {title: 'To handle', text: 'The next request opens in full, ready to accept or refuse.'}]},
        {id: 'manager', tab: 'Management', hint: 'In the office', eyebrow: 'CLUB MANAGEMENT', title: 'See how the whole club fits.', text: 'Members, memberships, staff, till closures and complaints: the manager reads the club rather than running the desk.',
          callouts: [{title: 'The month so far', text: 'Takings read against the same stretch of last month and the target.'}, {title: 'To decide', text: 'Complaints, leave and privacy requests that need the manager’s answer.'}, {title: 'The club in numbers', text: 'Memberships by state and how the register moves. Shape only, no real figures.'}]},
      ],
      ui: {
        shell: {tagline: 'Gym Platform', product: 'Product', language: 'English', status: 'Operational', statusNote: 'Checked just now'},
        member: {today: 'Today', next: 'Next · Today', className: 'Strength foundations', classMeta: '18:30 · Studio 2', week: 'week', access: 'You can enter', training: 'Training plan ready', pass: 'Show my card', book: 'Book', appointment: 'Trainer appointment', appointmentName: 'Programme review', appointmentMeta: 'Thu · 09:15', confirmed: 'Confirmed', bookings: 'Upcoming bookings', bookingList: [['Mobility', 'Sat · 10:00'], ['Indoor cycling', 'Mon · 19:00']], tabs: ['Today', 'Agenda', 'Card', 'Training', 'Profile']},
        desk: {
          nav: ['Dashboard', 'Members', 'Memberships', 'CRM', 'Till', 'Entries', 'Classes', 'Tasks', 'Challenges', 'Sales', 'Time off'],
          kicker: 'Desk · Today', club: 'Your club', shift: 'Shift open since 14:00', hours: 'Open until 22:00',
          waiting: 'Waiting at the desk', waitingText: 'things to do', queues: ['Rewards', 'Guests', 'Credentials', 'Appointments'], go: 'Work the queue',
          door: 'Entries today', doorRows: [['18:01', 'Member · class'], ['17:56', 'Guest of a member'], ['17:49', 'Member · open gym'], ['17:42', 'Refused · expired']], doorOpen: 'Open Entries',
          goals: 'Objectives set by the manager', goalsTitle: '2 of 3', goalsText: 'One objective still open.', pace: 'On track', rhythm: 'Today’s rhythm', rhythmNote: 'Entries per hour. The peak is at 08:00.',
          work: 'The desk, right now', workTitle: 'To handle', workBadge: '5 waiting', who: 'Appointment request', whoKind: 'Member', when: 'Thu · 09:15',
          next: 'Next at the desk', headline: 'Programme review', facts: [['With', 'Personal trainer'], ['Waiting', 'since 16:40']], accept: 'Accept', refuse: 'Refuse', then: 'Then 1 queued', thenRow: ['First assessment', 'Fri · 17:00'],
        },
        manager: {
          nav: ['Dashboard', 'Members', 'Missed', 'Memberships', 'Staff', 'Accounting', 'Stock', 'Tasks', 'Calendar', 'Closures', 'Complaints'],
          kicker: 'Your club · Day 16 of 30', title: 'Ahead of last month', versus: 'Takings, over the same stretch', legend: ['Taken', 'Last month, same stretch', 'Target'], means: 'Amounts are left out of this illustration.',
          decide: 'To decide', lead: '2 complaints to close', leadNote: 'Both were reported at the desk.', leadGo: 'Open', queue: [['1 leave request', 'Waiting for your answer'], ['Privacy requests', 'None open']],
          club: 'Numbers, not lists', clubTitle: 'The club’s members', segments: ['Active', 'Expiring', 'Frozen', 'Not renewed'], trend: 'The register, twelve weeks', trendFrom: '12 weeks ago', trendTo: 'Now',
          presence: 'In the club now', presenceTitle: 'Attendance and rooms', zones: ['Weights floor', 'Functional area', 'Studio 2'], zonesNote: 'How full each room is',
        },
      },
    },
    s04: {
      kicker: 'ONE CLUB, THREE VIEWPOINTS',
      title: 'One connected day.',
      lead: 'Follow a single day at the club. Each moment starts with one person and shows up in someone else’s view. That is the system at work.',
      lanes: {member: 'Member', desk: 'Front desk', manager: 'Management'},
      stepLabel: 'Moment', prev: 'Previous moment', next: 'Next moment', starts: 'Starts here', inView: 'In view', note: 'An illustrative day. Not live data.',
      moments: [
        {time: '07:10', title: 'Tonight’s class, booked', origin: 'member', lanes: {member: 'Books a place in the 18:30 class from the app.', desk: 'Tonight’s class list includes the booking.', manager: 'The calendar shows the day’s classes.'}},
        {time: '09:30', title: 'An arrival', origin: 'member', lanes: {member: 'Arrives at the club for a morning session.', desk: 'The visit is recorded in Entries.', manager: 'Entries feed the club overview.'}},
        {time: '13:00', title: 'A renewal to check', origin: 'desk', lanes: {member: 'Receives a notification about the membership.', desk: 'A notice flags renewals to verify.', manager: 'Memberships stay visible in the manager’s view.'}},
        {time: '17:30', title: 'Tomorrow’s cover', origin: 'manager', lanes: {member: null, desk: 'Reception plans cover through shifts and tasks.', manager: 'Spots a shift uncovered tomorrow.'}},
        {time: '22:00', title: 'Closing the day', origin: 'desk', lanes: {member: 'Sees tomorrow’s agenda in the app.', desk: 'Closes the shift and the till.', manager: 'Reads the closures and the weekly report.'}},
      ],
      outro: 'Every one of these moments is a real workflow in the product.',
      outroLink: 'Look closer at the details',
    },
    s05: {
      kicker: 'A CLOSER LOOK',
      title: 'Behind every session, the platform at work.',
      lead: 'Four parts of the product, explained plainly. Open one to see where it lives in the club.',
      note: 'Illustrative scenes and interface details. What each club sees depends on its own setup.',
      items: [
        {id: 'member', title: 'Member journeys', body: 'Members get their own view of the club: profile, membership, training, progress and bookings in one place. Each club decides what its members see.', points: ['Profile & membership', 'Training & progress', 'Configured per club'], caption: 'Training floor · the member’s side',
          card: {label: 'Member view', rows: [['Membership', 'Active'], ['Next class', '18:30'], ['Training log', 'This week']]}},
        {id: 'schedule', title: 'Scheduling that connects', body: 'Classes, the course timetable and personal-trainer appointments are planned in the same system members book from, so the club and its members share one calendar.', points: ['Classes & timetable', 'Trainer appointments', 'Member bookings'], caption: 'Functional area · class and trainer time',
          card: {label: 'Thursday', rows: [['07:00', 'Mobility · class'], ['09:15', 'Programme review · trainer'], ['18:30', 'Strength foundations · class']]}},
        {id: 'desk', title: 'A working front desk', body: 'Entries, member records, memberships and the till are laid out in the order reception uses them, with notices such as renewals to verify.', points: ['Entries', 'Members & memberships', 'Till & shift close'], caption: 'From the desk · the whole floor in view',
          card: {label: 'Entries · Today', rows: [['07:12', 'Active'], ['07:40', 'Renewal to verify'], ['08:05', 'Active']]}},
        {id: 'radio', title: 'Sound, part of the space', body: 'Aureon Radio plays from a browser: an audio library, playlists, a schedule and announcements for the club floor. No extra radio hardware is required.', points: ['Library & playlists', 'Schedule', 'Announcements'], caption: 'Overhead · light and sound for the room',
          card: {label: 'Radio · Now playing', rows: [['Playlist', 'Morning floor'], ['Schedule', 'Evening classes'], ['Announcement', '18:25']]}},
      ],
    },
    s06: {
      kicker: 'READY WHEN YOUR CLUB IS',
      title: ['The best experience', 'is the one that feels connected.'],
      bodyWithApp: 'Already using Aureon? Open your gym’s verified application, or keep exploring what sits behind it.',
      bodyNoApp: 'Take another look at how Aureon connects members, the front desk and management, one club at a time.',
      explore: 'Explore the platform', openApp: 'Open your club’s app',
      previewNote: 'App entry is not configured in this preview.',
      revisit: 'Revisit',
      revisitLinks: [['platform', 'One coherent system'], ['connected', 'Different roles'], ['gyms', 'One connected day'], ['details', 'A closer look']],
      caption: 'AUREON · THE CLUB, CONNECTED',
    },
    footer: {platform: 'Platform', language: 'Language', tagline: 'Members, front desk and management, connected.'},
  },
  sq: {
    s02: {
      kicker: 'NJË SISTEM I LIDHUR',
      title: ['Një palestër është më shumë', 'se pajisjet e saj.'],
      lead: 'Çdo vizitë kalon nga dera, orari, ekipi dhe vendimet e përditshme. Aureon i lidh këto momente, ndërsa secili punon me pamjen e ndërtuar për rolin e vet.',
      imageAlt: 'Pamje nga afër e një shufre me pesha mbi një rack force, me shenjën Aureon të ndriçuar në murin prej druri.',
      imageLabel: 'SALLA',
      imageNote: 'Aty ku nis çdo vizitë',
      pathLabel: 'Nga salla e stërvitjes te zyra',
      stations: [
        {icon: 'entry', title: 'Hyrjet', text: 'Mbërritjet regjistrohen në recepsion, pranë kartelës dhe anëtarësimit të anëtarit.', who: ['Anëtari', 'Recepsioni']},
        {icon: 'schedule', title: 'Klasat dhe agjenda', text: 'Klasat, orari i kurseve dhe takimet me trajnerin ndajnë të njëjtin kalendar.', who: ['Koordinatori i kurseve', 'Trajneri personal']},
        {icon: 'team', title: 'Ekipi', text: 'Turnet, detyrat dhe lejet e mbajnë stafin të koordinuar.', who: ['Recepsioni', 'Koordinatorët']},
        {icon: 'overview', title: 'Drejtimi', text: 'Anëtarësimet, stafi, mbylljet e arkës dhe ankesat bashkohen në pamjen e menaxherit.', who: ['Menaxheri']},
      ],
      note: 'Modulet dhe rolet sipas produktit aktual Aureon.',
    },
    s03: {
      kicker: 'PLATFORMA NË PRAKTIKË',
      title: 'Role të ndryshme. Një pamje e lidhur.',
      lead: 'Zgjidhni një këndvështrim. E njëjta palestër duket ndryshe nga telefoni i anëtarit, nga recepsioni dhe nga zyra e menaxherit.',
      disclosure: 'Koncept përfaqësues bazuar në strukturën e produktit Aureon. Pa të dhëna reale.',
      selector: 'Zgjidhni një këndvështrim',
      anatomy: 'Çfarë po shihni',
      roles: [
        {id: 'member', tab: 'Anëtari', hint: 'Në aplikacion', eyebrow: 'PËRVOJA E ANËTARIT', title: 'Stërvitja juaj, gjithmonë pranë.', text: 'Klasat, rezervimet, takimet me trajnerin dhe progresi, të organizuara rreth javës së një anëtari.',
          callouts: [{title: 'Çfarë vjen më pas', text: 'Klasa e rezervuar hap ditën, me kartën e palestrës vetëm një prekje larg.'}, {title: 'Takimi me trajnerin', text: 'Koha me trajnerin personal qëndron pranë rezervimeve të klasave.'}, {title: 'Seksionet e anëtarit', text: 'Sot, Axhenda, Karta, Stërvitja dhe Profili, navigimi i vetë anëtarit.'}]},
        {id: 'desk', tab: 'Recepsioni', hint: 'Në sportel', eyebrow: 'RECEPSIONI', title: 'Detajet që krijojnë mirëpritjen.', text: 'Kush pret, kush sapo hyri dhe çfarë duhet përgjigjur më pas: dita e recepsionit në një pamje.',
          callouts: [{title: 'Çfarë pret', text: 'Shpërblimet, të ftuarit, kredencialet dhe takimet mblidhen në një radhë.'}, {title: 'Hyrjet', text: 'Çdo mbërritje regjistrohet në çast, përfshirë këdo që refuzohet.'}, {title: 'Për t’u trajtuar', text: 'Kërkesa e radhës hapet e plotë, gati për t’u pranuar ose refuzuar.'}]},
        {id: 'manager', tab: 'Drejtimi', hint: 'Në zyrë', eyebrow: 'DREJTIMI I PALESTRËS', title: 'Gjithçka në një pamje më të qartë.', text: 'Anëtarët, anëtarësimet, stafi, mbylljet e arkës dhe ankesat: menaxheri e lexon palestrën, nuk e drejton sportelin.',
          callouts: [{title: 'Muaji deri tani', text: 'Arkëtimet krahasohen me të njëjtën periudhë të muajit të kaluar dhe me objektivin.'}, {title: 'Për t’u vendosur', text: 'Ankesat, mungesat dhe kërkesat e privatësisë që presin përgjigjen e menaxherit.'}, {title: 'Palestra në numra', text: 'Anëtarësimet sipas gjendjes dhe lëvizja e regjistrit. Vetëm forma, pa shifra reale.'}]},
      ],
      ui: {
        shell: {tagline: 'Platformë fitnesi', product: 'Produkti', language: 'Shqip', status: 'Në punë', statusNote: 'Kontrolluar tani'},
        member: {today: 'Sot', next: 'E radhës · Sot', className: 'Bazat e forcës', classMeta: '18:30 · Studio 2', week: 'javë', access: 'Mund të hyni', training: 'Programi është gati', pass: 'Shfaq kartën', book: 'Rezervo', appointment: 'Takim me trajnerin', appointmentName: 'Rishikimi i programit', appointmentMeta: 'Enj · 09:15', confirmed: 'Konfirmuar', bookings: 'Rezervimet e ardhshme', bookingList: [['Lëvizshmëri', 'Sht · 10:00'], ['Çiklizëm në sallë', 'Hën · 19:00']], tabs: ['Sot', 'Axhenda', 'Karta', 'Stërvitja', 'Profili']},
        desk: {
          nav: ['Paneli', 'Anëtarët', 'Anëtarësimet', 'CRM', 'Arka', 'Hyrjet', 'Klasat', 'Detyrat', 'Sfida', 'Shitjet', 'Pushimet'],
          kicker: 'Recepsioni · Sot', club: 'Palestra juaj', shift: 'Turni i hapur që nga 14:00', hours: 'Hapur deri në 22:00',
          waiting: 'Në pritje në recepsion', waitingText: 'gjëra për t’u bërë', queues: ['Shpërblime', 'Të ftuar', 'Kredenciale', 'Takime'], go: 'Menaxho radhën',
          door: 'Hyrjet sot', doorRows: [['18:01', 'Anëtar · klasë'], ['17:56', 'I ftuar i një anëtari'], ['17:49', 'Anëtar · sallë e lirë'], ['17:42', 'Refuzuar · skaduar']], doorOpen: 'Hap Hyrjet',
          goals: 'Objektivat nga menaxheri', goalsTitle: '2 nga 3', goalsText: 'Një objektiv ende i hapur.', pace: 'Në rrugë', rhythm: 'Ritmi i sotshëm', rhythmNote: 'Hyrje në orë. Kulmi është në 08:00.',
          work: 'Recepsioni, tani', workTitle: 'Për t’u trajtuar', workBadge: '5 në pritje', who: 'Kërkesë për takim', whoKind: 'Anëtar', when: 'Enj · 09:15',
          next: 'I radhës në recepsion', headline: 'Rishikimi i programit', facts: [['Me', 'Trajner personal'], ['Në pritje', 'që nga 16:40']], accept: 'Prano', refuse: 'Refuzo', then: 'Pastaj 1 në radhë', thenRow: ['Vlerësimi i parë', 'Pre · 17:00'],
        },
        manager: {
          nav: ['Paneli', 'Anëtarët', 'Të humburit', 'Anëtarësimet', 'Stafi', 'Kontabiliteti', 'Depoja', 'Detyrat', 'Kalendari', 'Mbylljet', 'Ankesat'],
          kicker: 'Palestra juaj · Dita 16 nga 30', title: 'Përpara muajit të kaluar', versus: 'Arkëtimet, në të njëjtën periudhë', legend: ['Arkëtuar', 'Muaji i kaluar, njëjta periudhë', 'Objektivi'], means: 'Shumat nuk shfaqen në këtë ilustrim.',
          decide: 'Për t’u vendosur', lead: '2 ankesa për t’u mbyllur', leadNote: 'Të dyja u raportuan në recepsion.', leadGo: 'Hap', queue: [['1 kërkesë mungese', 'Në pritje të përgjigjes suaj'], ['Kërkesa privatësie', 'Asnjë e hapur']],
          club: 'Numra, jo lista', clubTitle: 'Anëtarët e palestrës', segments: ['Aktivë', 'Në skadim', 'Të ngrirë', 'Të parinovuar'], trend: 'Regjistri, dymbëdhjetë javë', trendFrom: '12 javë më parë', trendTo: 'Tani',
          presence: 'Në palestër tani', presenceTitle: 'Frekuenca dhe sallat', zones: ['Salla e peshave', 'Zona funksionale', 'Studio 2'], zonesNote: 'Sa e mbushur është çdo sallë',
        },
      },
    },
    s04: {
      kicker: 'NJË PALESTËR, TRE KËNDVËSHTRIME',
      title: 'Një ditë e lidhur.',
      lead: 'Ndiqni një ditë të vetme në palestër. Çdo moment nis nga një person dhe shfaqet në pamjen e dikujt tjetër. Ky është sistemi në punë.',
      lanes: {member: 'Anëtari', desk: 'Recepsioni', manager: 'Drejtimi'},
      stepLabel: 'Momenti', prev: 'Momenti i mëparshëm', next: 'Momenti tjetër', starts: 'Nis këtu', inView: 'E sheh', note: 'Një ditë ilustruese. Pa të dhëna reale.',
      moments: [
        {time: '07:10', title: 'Klasa e mbrëmjes, e rezervuar', origin: 'member', lanes: {member: 'Rezervon një vend në klasën e 18:30 nga aplikacioni.', desk: 'Lista e klasës së mbrëmjes përfshin rezervimin.', manager: 'Kalendari tregon klasat e ditës.'}},
        {time: '09:30', title: 'Një mbërritje', origin: 'member', lanes: {member: 'Mbërrin në palestër për një seancë mëngjesi.', desk: 'Vizita regjistrohet te Hyrjet.', manager: 'Hyrjet ushqejnë përmbledhjen e palestrës.'}},
        {time: '13:00', title: 'Një rinovim për të kontrolluar', origin: 'desk', lanes: {member: 'Merr një njoftim për anëtarësimin.', desk: 'Një njoftim sinjalizon rinovimet për t’u verifikuar.', manager: 'Anëtarësimet mbeten të dukshme në pamjen e menaxherit.'}},
        {time: '17:30', title: 'Mbulimi i nesërm', origin: 'manager', lanes: {member: null, desk: 'Recepsioni planifikon mbulimin me turne dhe detyra.', manager: 'Vë re një turn të pambuluar për nesër.'}},
        {time: '22:00', title: 'Mbyllja e ditës', origin: 'desk', lanes: {member: 'Shikon agjendën e nesërme në aplikacion.', desk: 'Mbyll turnin dhe arkën.', manager: 'Lexon mbylljet dhe raportin javor.'}},
      ],
      outro: 'Secili prej këtyre momenteve është një proces real në produkt.',
      outroLink: 'Shikoni detajet nga afër',
    },
    s05: {
      kicker: 'MË NË DETAJE',
      title: 'Pas çdo seance, platforma në punë.',
      lead: 'Katër pjesë të produktit, të shpjeguara thjesht. Hapni një për të parë ku jeton në palestër.',
      note: 'Skena dhe detaje ndërfaqeje ilustruese. Ajo që sheh çdo palestër varet nga konfigurimi i saj.',
      items: [
        {id: 'member', title: 'Rrugëtimi i anëtarit', body: 'Anëtarët kanë pamjen e tyre të palestrës: profilin, anëtarësimin, stërvitjen, progresin dhe rezervimet në një vend. Çdo palestër vendos çfarë shohin anëtarët e saj.', points: ['Profili dhe anëtarësimi', 'Stërvitja dhe progresi', 'Konfigurim për çdo palestër'], caption: 'Salla e stërvitjes · ana e anëtarit',
          card: {label: 'Pamja e anëtarit', rows: [['Anëtarësimi', 'Aktiv'], ['Klasa e radhës', '18:30'], ['Ditari i stërvitjes', 'Këtë javë']]}},
        {id: 'schedule', title: 'Orari i lidhur', body: 'Klasat, orari i kurseve dhe takimet me trajnerin personal planifikohen në të njëjtin sistem nga i cili rezervojnë anëtarët, ndaj palestra dhe anëtarët ndajnë një kalendar.', points: ['Klasat dhe orari', 'Takimet me trajnerin', 'Rezervimet e anëtarëve'], caption: 'Zona funksionale · koha e klasave dhe trajnerëve',
          card: {label: 'E enjte', rows: [['07:00', 'Lëvizshmëri · klasë'], ['09:15', 'Rishikimi i programit · trajner'], ['18:30', 'Bazat e forcës · klasë']]}},
        {id: 'desk', title: 'Recepsion funksional', body: 'Hyrjet, kartelat e anëtarëve, anëtarësimet dhe arka renditen sipas mënyrës si i përdor recepsioni, me njoftime si rinovimet për t’u verifikuar.', points: ['Hyrjet', 'Anëtarët dhe anëtarësimet', 'Arka dhe mbyllja e turnit'], caption: 'Nga recepsioni · gjithë salla në pamje',
          card: {label: 'Hyrjet · Sot', rows: [['07:12', 'Aktiv'], ['07:40', 'Rinovim për verifikim'], ['08:05', 'Aktiv']]}},
        {id: 'radio', title: 'Tingulli, pjesë e hapësirës', body: 'Aureon Radio luan nga shfletuesi: bibliotekë audio, playlist-a, orar dhe njoftime për sallën. Nuk nevojitet pajisje shtesë radioje.', points: ['Biblioteka dhe playlist-at', 'Orari', 'Njoftimet'], caption: 'Lart · drita dhe tingulli i sallës',
          card: {label: 'Radio · Po luhet', rows: [['Playlist', 'Mëngjesi në sallë'], ['Orari', 'Klasat e mbrëmjes'], ['Njoftim', '18:25']]}},
      ],
    },
    s06: {
      kicker: 'KUR PALESTRA JUAJ ËSHTË GATI',
      title: ['Përvoja më e mirë', 'është ajo që ndihet e lidhur.'],
      bodyWithApp: 'E përdorni tashmë Aureon? Hapni aplikacionin e verifikuar të palestrës suaj ose vazhdoni të zbuloni çfarë ka pas tij.',
      bodyNoApp: 'Shikoni sërish si Aureon lidh anëtarët, recepsionin dhe drejtimin, palestër pas palestre.',
      explore: 'Zbulo platformën', openApp: 'Hap aplikacionin e palestrës',
      previewNote: 'Lidhja e aplikacionit nuk është konfiguruar në këtë version prove.',
      revisit: 'Rishikoni',
      revisitLinks: [['platform', 'Një sistem i lidhur'], ['connected', 'Role të ndryshme'], ['gyms', 'Një ditë e lidhur'], ['details', 'Më në detaje']],
      caption: 'AUREON · PALESTRA, E LIDHUR',
    },
    footer: {platform: 'Platforma', language: 'Gjuha', tagline: 'Anëtarët, recepsioni dhe drejtimi, të lidhur.'},
  },
  it: {
    s02: {
      kicker: 'UN SISTEMA CONNESSO',
      title: ['Una palestra è molto più', 'delle sue attrezzature.'],
      lead: 'Ogni visita attraversa un ingresso, un palinsesto, un team e tante decisioni. Aureon collega questi momenti, e ognuno lavora dalla vista pensata per il proprio ruolo.',
      imageAlt: 'Primo piano di un bilanciere carico appoggiato su un rack, con il chevron Aureon illuminato sulla parete in legno.',
      imageLabel: 'LA SALA',
      imageNote: 'Dove inizia ogni visita',
      pathLabel: 'Dalla sala pesi all’ufficio',
      stations: [
        {icon: 'entry', title: 'Ingressi', text: 'Gli arrivi vengono registrati in reception, accanto alla scheda e all’abbonamento del socio.', who: ['Socio', 'Reception']},
        {icon: 'schedule', title: 'Corsi e agenda', text: 'Corsi, palinsesto e appuntamenti con il trainer condividono un unico calendario.', who: ['Coordinatore Corsi', 'Personal Trainer']},
        {icon: 'team', title: 'Team', text: 'Turni, attività e ferie tengono coordinato chi manda avanti il club.', who: ['Reception', 'Coordinatori']},
        {icon: 'overview', title: 'Direzione', text: 'Abbonamenti, staff, chiusure di cassa e reclami confluiscono nella vista del manager.', who: ['Manager']},
      ],
      note: 'Moduli e ruoli come definiti nell’attuale prodotto Aureon.',
    },
    s03: {
      kicker: 'LA PIATTAFORMA NEL CONTESTO',
      title: 'Ruoli diversi. Una visione connessa.',
      lead: 'Scegli una prospettiva. Lo stesso club appare diverso dal telefono del socio, dalla reception e dall’ufficio del manager.',
      disclosure: 'Concept rappresentativo basato sulla struttura del prodotto Aureon. Nessun dato reale.',
      selector: 'Scegli una prospettiva',
      anatomy: 'Cosa stai guardando',
      roles: [
        {id: 'member', tab: 'Socio', hint: 'Nell’app', eyebrow: 'ESPERIENZA SOCIO', title: 'Il tuo allenamento, a portata di mano.', text: 'Corsi, prenotazioni, appuntamenti con il trainer e progressi, organizzati attorno alla settimana del socio.',
          callouts: [{title: 'Cosa viene dopo', text: 'Il prossimo corso prenotato apre la giornata, con la tessera a un tocco.'}, {title: 'Appuntamento con il trainer', text: 'Il tempo con il personal trainer sta accanto alle prenotazioni dei corsi.'}, {title: 'Sezioni del socio', text: 'Oggi, Agenda, Tessera, Allenamento e Profilo: la navigazione del socio.'}]},
        {id: 'desk', tab: 'Reception', hint: 'Al banco', eyebrow: 'RECEPTION', title: 'I dettagli di una buona accoglienza.', text: 'Chi aspetta, chi è appena entrato e a cosa rispondere dopo: la giornata del banco in un’unica vista.',
          callouts: [{title: 'Cosa è in attesa', text: 'Premi, ospiti, credenziali e appuntamenti si raccolgono in un’unica coda.'}, {title: 'Ingressi', text: 'Ogni arrivo viene registrato sul momento, compreso chi viene respinto.'}, {title: 'Da gestire', text: 'La prossima richiesta si apre per intero, pronta da accettare o rifiutare.'}]},
        {id: 'manager', tab: 'Direzione', hint: 'In ufficio', eyebrow: 'GESTIONE DEL CLUB', title: 'Una visione più chiara di ogni attività.', text: 'Soci, abbonamenti, staff, chiusure di cassa e reclami: il manager legge il club invece di gestire il banco.',
          callouts: [{title: 'Il mese finora', text: 'Gli incassi si leggono sullo stesso tratto del mese scorso e sull’obiettivo.'}, {title: 'Da decidere', text: 'Reclami, assenze e richieste privacy che aspettano la risposta del manager.'}, {title: 'Il club in numeri', text: 'Gli abbonamenti per stato e l’andamento del registro. Solo la forma, nessuna cifra reale.'}]},
      ],
      ui: {
        shell: {tagline: 'Piattaforma fitness', product: 'Prodotto', language: 'Italiano', status: 'Operativo', statusNote: 'Verificato ora'},
        member: {today: 'Oggi', next: 'Prossimo · Oggi', className: 'Fondamentali di forza', classMeta: '18:30 · Sala 2', week: 'settimana', access: 'Puoi entrare', training: 'Scheda pronta', pass: 'Mostra la tessera', book: 'Prenota', appointment: 'Appuntamento con il trainer', appointmentName: 'Revisione della scheda', appointmentMeta: 'Gio · 09:15', confirmed: 'Confermato', bookings: 'Prossime prenotazioni', bookingList: [['Mobilità', 'Sab · 10:00'], ['Indoor cycling', 'Lun · 19:00']], tabs: ['Oggi', 'Agenda', 'Tessera', 'Allenamento', 'Profilo']},
        desk: {
          nav: ['Dashboard', 'Soci', 'Abbonamenti', 'CRM', 'Cassa', 'Ingressi', 'Corsi', 'Attività', 'Sfide', 'Vendite', 'Ferie e assenze'],
          kicker: 'Banco · Oggi', club: 'Il tuo club', shift: 'Turno aperto dalle 14:00', hours: 'Aperto fino alle 22:00',
          waiting: 'In attesa al banco', waitingText: 'cose da fare', queues: ['Premi', 'Ospiti', 'Credenziali', 'Appuntamenti'], go: 'Gestisci la coda',
          door: 'Ingressi di oggi', doorRows: [['18:01', 'Socio · corso'], ['17:56', 'Ospite di un socio'], ['17:49', 'Socio · sala pesi'], ['17:42', 'Respinto · scaduto']], doorOpen: 'Apri Ingressi',
          goals: 'Obiettivi assegnati dal manager', goalsTitle: '2 di 3', goalsText: 'Un obiettivo ancora aperto.', pace: 'In linea', rhythm: 'Il ritmo di oggi', rhythmNote: 'Ingressi per ora. Il picco è alle 08:00.',
          work: 'Il banco, adesso', workTitle: 'Da gestire', workBadge: '5 in attesa', who: 'Richiesta di appuntamento', whoKind: 'Socio', when: 'Gio · 09:15',
          next: 'Prossimo al banco', headline: 'Revisione della scheda', facts: [['Con', 'Personal trainer'], ['In attesa', 'dalle 16:40']], accept: 'Accetta', refuse: 'Rifiuta', then: 'Poi 1 in coda', thenRow: ['Prima valutazione', 'Ven · 17:00'],
        },
        manager: {
          nav: ['Dashboard', 'Soci', 'Mancati', 'Abbonamenti', 'Staff', 'Contabilità', 'Magazzino', 'Attività', 'Calendario', 'Chiusure', 'Reclami'],
          kicker: 'Il tuo club · Giorno 16 di 30', title: 'Avanti sul mese scorso', versus: 'Incassi, sullo stesso tratto', legend: ['Incassato', 'Mese scorso, stesso tratto', 'Obiettivo'], means: 'Gli importi non compaiono in questa illustrazione.',
          decide: 'Da decidere', lead: '2 reclami da chiudere', leadNote: 'Entrambi segnalati al banco.', leadGo: 'Apri', queue: [['1 richiesta di assenza', 'In attesa della tua risposta'], ['Richieste privacy', 'Nessuna aperta']],
          club: 'Numeri, non elenchi', clubTitle: 'I soci del club', segments: ['Attivi', 'In scadenza', 'Congelati', 'Non rinnovati'], trend: 'Il registro, dodici settimane', trendFrom: '12 settimane fa', trendTo: 'Ora',
          presence: 'Nel club adesso', presenceTitle: 'Frequenza e sale', zones: ['Sala pesi', 'Area funzionale', 'Sala 2'], zonesNote: 'Quanto è piena ogni sala',
        },
      },
    },
    s04: {
      kicker: 'UN CLUB, TRE PUNTI DI VISTA',
      title: 'Una giornata connessa.',
      lead: 'Segui una sola giornata al club. Ogni momento parte da una persona e compare nella vista di qualcun altro. È il sistema al lavoro.',
      lanes: {member: 'Socio', desk: 'Reception', manager: 'Direzione'},
      stepLabel: 'Momento', prev: 'Momento precedente', next: 'Momento successivo', starts: 'Parte da qui', inView: 'Lo vede', note: 'Una giornata illustrativa. Nessun dato reale.',
      moments: [
        {time: '07:10', title: 'Il corso di stasera, prenotato', origin: 'member', lanes: {member: 'Prenota un posto nel corso delle 18:30 dall’app.', desk: 'La lista del corso di stasera include la prenotazione.', manager: 'Il calendario mostra i corsi del giorno.'}},
        {time: '09:30', title: 'Un arrivo', origin: 'member', lanes: {member: 'Arriva al club per una sessione mattutina.', desk: 'La visita viene registrata negli Ingressi.', manager: 'Gli ingressi alimentano la panoramica del club.'}},
        {time: '13:00', title: 'Un rinnovo da controllare', origin: 'desk', lanes: {member: 'Riceve una notifica sull’abbonamento.', desk: 'Un avviso segnala i rinnovi da verificare.', manager: 'Gli abbonamenti restano visibili nella vista del manager.'}},
        {time: '17:30', title: 'La copertura di domani', origin: 'manager', lanes: {member: null, desk: 'La reception organizza la copertura con turni e attività.', manager: 'Nota un turno scoperto domani.'}},
        {time: '22:00', title: 'La chiusura della giornata', origin: 'desk', lanes: {member: 'Vede l’agenda di domani nell’app.', desk: 'Chiude il turno e la cassa.', manager: 'Legge le chiusure e il report settimanale.'}},
      ],
      outro: 'Ognuno di questi momenti è un flusso reale del prodotto.',
      outroLink: 'Guarda i dettagli da vicino',
    },
    s05: {
      kicker: 'NEL DETTAGLIO',
      title: 'Dietro ogni sessione, la piattaforma al lavoro.',
      lead: 'Quattro parti del prodotto, spiegate con semplicità. Aprine una per vedere dove vive nel club.',
      note: 'Scene e dettagli d’interfaccia illustrativi. Ciò che vede ogni club dipende dalla sua configurazione.',
      items: [
        {id: 'member', title: 'Percorsi dei soci', body: 'I soci hanno la propria vista del club: profilo, abbonamento, allenamento, progressi e prenotazioni in un unico posto. Ogni club decide cosa vedono i suoi soci.', points: ['Profilo e abbonamento', 'Allenamento e progressi', 'Configurato per club'], caption: 'Sala pesi · il lato del socio',
          card: {label: 'Vista socio', rows: [['Abbonamento', 'Attivo'], ['Prossimo corso', '18:30'], ['Diario di allenamento', 'Questa settimana']]}},
        {id: 'schedule', title: 'Pianificazione connessa', body: 'Corsi, palinsesto e appuntamenti con il personal trainer si pianificano nello stesso sistema da cui prenotano i soci, così club e soci condividono un unico calendario.', points: ['Corsi e palinsesto', 'Appuntamenti con il trainer', 'Prenotazioni dei soci'], caption: 'Area funzionale · tempo per corsi e trainer',
          card: {label: 'Giovedì', rows: [['07:00', 'Mobilità · corso'], ['09:15', 'Revisione della scheda · trainer'], ['18:30', 'Fondamentali di forza · corso']]}},
        {id: 'desk', title: 'Una reception operativa', body: 'Ingressi, schede soci, abbonamenti e cassa sono disposti nell’ordine in cui li usa la reception, con avvisi come i rinnovi da verificare.', points: ['Ingressi', 'Soci e abbonamenti', 'Cassa e chiusura turno'], caption: 'Dal banco · tutta la sala sotto controllo',
          card: {label: 'Ingressi · Oggi', rows: [['07:12', 'Attivo'], ['07:40', 'Rinnovo da verificare'], ['08:05', 'Attivo']]}},
        {id: 'radio', title: 'Il suono, parte dello spazio', body: 'Aureon Radio funziona dal browser: libreria audio, playlist, palinsesto e annunci per la sala. Non serve hardware radio aggiuntivo.', points: ['Libreria e playlist', 'Palinsesto', 'Annunci'], caption: 'In alto · luce e suono della sala',
          card: {label: 'Radio · In riproduzione', rows: [['Playlist', 'Mattina in sala'], ['Palinsesto', 'Corsi serali'], ['Annuncio', '18:25']]}},
      ],
    },
    s06: {
      kicker: 'QUANDO IL TUO CLUB È PRONTO',
      title: ['L’esperienza migliore', 'è quella che si sente connessa.'],
      bodyWithApp: 'Usi già Aureon? Apri l’applicazione verificata della tua palestra, oppure continua a scoprire cosa c’è dietro.',
      bodyNoApp: 'Riguarda come Aureon collega soci, reception e direzione, un club alla volta.',
      explore: 'Esplora la piattaforma', openApp: 'Apri l’app del tuo club',
      previewNote: 'Il link dell’app non è configurato in questa anteprima.',
      revisit: 'Rivedi',
      revisitLinks: [['platform', 'Un sistema connesso'], ['connected', 'Ruoli diversi'], ['gyms', 'Una giornata connessa'], ['details', 'Nel dettaglio']],
      caption: 'AUREON · IL CLUB, CONNESSO',
    },
    footer: {platform: 'Piattaforma', language: 'Lingua', tagline: 'Soci, reception e direzione, connessi.'},
  },
};
