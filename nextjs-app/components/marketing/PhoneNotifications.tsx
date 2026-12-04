/* A phone lock screen showing CargoPax notifications, drawn in HTML so it
   stays sharp at any size and needs no client JavaScript (the marketing
   pages ship none). The titles and bodies are written exactly the way
   lib/jobs.ts builds a push: "CargoPax: <label>" or "Delivered: <label>",
   then one "<change>: <date>" line per change. Keep them in step if that
   wording changes. */

export interface PhoneNotification {
  title: string;
  body: string[];
  when: string;
}

export const SAMPLE_NOTIFICATIONS: PhoneNotification[] = [
  { title: 'CargoPax: Standing desk frame', body: ['Out for delivery: 2026-12-04'], when: 'now' },
  {
    title: 'CargoPax: Label printer',
    body: ['On the way: 2026-12-03', 'Estimated delivery: 2026-12-08'],
    when: '9:12 AM'
  },
  { title: 'Delivered: Replacement monitor', body: ['Delivered: 2026-12-02'], when: 'Wed' }
];

export default function PhoneNotifications({
  notifications = SAMPLE_NOTIFICATIONS,
  className = ''
}: {
  notifications?: PhoneNotification[];
  className?: string;
}) {
  return (
    <figure className={`mx-auto w-[320px] max-w-full ${className}`}>
      <div
        className="relative rounded-[2.75rem] bg-gray-900 p-3 shadow-2xl ring-1 ring-gray-900/10"
        role="img"
        aria-label={`A phone lock screen with ${notifications.length} CargoPax notifications: ${notifications
          .map(n => `${n.title}, ${n.body.join(', ')}`)
          .join('; ')}`}
      >
        <div className="relative overflow-hidden rounded-[2.1rem] bg-gradient-to-b from-sky-500 via-blue-700 to-indigo-950 h-[530px]">
          {/* camera cut-out */}
          <div className="absolute left-1/2 top-3 h-6 w-24 -translate-x-1/2 rounded-full bg-gray-900" />

          <div className="pt-16 text-center text-white">
            <p className="text-sm font-medium opacity-90">Friday, December 4</p>
            <p className="text-6xl font-semibold tracking-tight leading-tight">10:24</p>
          </div>

          <ul className="mt-8 space-y-2 px-3" aria-hidden="true">
            {notifications.map(n => (
              <li key={n.title} className="rounded-2xl bg-white/85 px-3 py-2.5 shadow-sm backdrop-blur">
                <div className="flex items-start gap-2.5">
                  <img src="/icon-192.png" alt="" width={36} height={36} className="mt-0.5 h-9 w-9 rounded-lg" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-[11px] font-medium uppercase tracking-wide text-gray-500">CargoPax</p>
                      <p className="shrink-0 text-[11px] text-gray-500">{n.when}</p>
                    </div>
                    <p className="text-[13px] font-semibold leading-snug text-gray-900">{n.title}</p>
                    {n.body.map(line => (
                      <p key={line} className="text-[13px] leading-snug text-gray-700">
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="absolute bottom-2 left-1/2 h-1 w-28 -translate-x-1/2 rounded-full bg-white/70" />
        </div>
      </div>
    </figure>
  );
}
