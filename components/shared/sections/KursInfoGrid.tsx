type KursInfoGridProps = {
  kurszeit: string[]
  ort: string
  mitzubringen?: string | null
  mitzubringenIcon?: string
  groupLabel?: string
}

export default function KursInfoGrid({ kurszeit, ort, mitzubringen, mitzubringenIcon = 'shopping_bag', groupLabel }: KursInfoGridProps) {
  return (
    <section className={`relative z-20 px-6 ${groupLabel ? 'py-12' : '-mt-12'}`}>
      {groupLabel && (
        <h3 className="text-2xl font-black text-primary text-center mb-4">{groupLabel}</h3>
      )}
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-8 border border-surface-container-high rounded-xl shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
          <span className="material-symbols-outlined text-primary-container text-3xl">schedule</span>
          <div>
            <h3 className="font-headline-md text-primary-container text-lg">Wann</h3>
            {kurszeit.map(z => <p key={z} className="text-on-surface-variant font-body-md">{z}</p>)}
          </div>
        </div>
        <div className="bg-white p-8 border border-surface-container-high rounded-xl shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
          <span className="material-symbols-outlined text-primary-container text-3xl">location_on</span>
          <div>
            <h3 className="font-headline-md text-primary-container text-lg">Wo</h3>
            <p className="text-on-surface-variant font-body-md">{ort}</p>
          </div>
        </div>
        {mitzubringen && (
          <div className="bg-white p-8 border border-surface-container-high rounded-xl shadow-sm flex items-start gap-4 transition-all hover:shadow-md">
            <span className="material-symbols-outlined text-primary-container text-3xl">{mitzubringenIcon}</span>
            <div>
              <h3 className="font-headline-md text-primary-container text-lg">Mitbringen</h3>
              <p className="text-on-surface-variant font-body-md">{mitzubringen}</p>
            </div>
          </div>
          )}
      </div>
    </section>
  )
}
