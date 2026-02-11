export default function HomePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-50">
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h1 className="text-4xl font-bold">ApexVest Pro</h1>
        <p className="mt-4 max-w-2xl text-slate-300">
          Institutional-style investment dashboard with secure automation for deposits,
          withdrawals, package management, referral tracking, and daily rewards.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-4">
          {[
            ["Active Investments", "$12,840"],
            ["Today Profit", "$184.40"],
            ["Pending Deposits", "21"],
            ["Pending Withdrawals", "9"]
          ].map(([label, value]) => (
            <div key={label} className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
              <p className="text-sm text-slate-400">{label}</p>
              <p className="mt-2 text-2xl font-semibold">{value}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
