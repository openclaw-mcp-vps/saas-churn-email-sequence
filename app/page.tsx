export default function Page() {
  const faqs = [
    {
      q: 'How does ChurnGuard detect cancellations?',
      a: 'ChurnGuard listens to webhooks from Stripe, Paddle, or Lemon Squeezy. When a subscription is cancelled, it instantly triggers your configured email sequence.'
    },
    {
      q: 'Can I customize the win-back email templates?',
      a: 'Yes. You get a full template editor with merge tags for name, plan, discount code, and more. Set timing delays between each email in the sequence.'
    },
    {
      q: 'What happens if a user resubscribes mid-sequence?',
      a: 'ChurnGuard automatically stops the sequence the moment a user resubscribes, so they never receive an awkward win-back email after returning.'
    }
  ]

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          For SaaS Founders &amp; Growth Teams
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Losing Customers.<br />
          <span className="text-[#58a6ff]">Win Them Back Automatically.</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          ChurnGuard detects cancellations via webhook and fires a personalized email sequence with win-back offers and discount codes — on autopilot.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors"
        >
          Start Winning Back Users — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for 7-day trial. Cancel anytime.</p>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { stat: '3x', label: 'Average win-back rate vs manual outreach' },
            { stat: '< 60s', label: 'Time to trigger after cancellation detected' },
            { stat: '100%', label: 'Automated — zero manual work required' }
          ].map((item) => (
            <div key={item.stat} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-3xl font-bold text-[#58a6ff] mb-1">{item.stat}</div>
              <div className="text-sm text-[#8b949e]">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg">
          <div className="text-sm text-[#58a6ff] font-semibold uppercase tracking-widest mb-2">Starter</div>
          <div className="text-5xl font-bold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to recover churned revenue</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited email sequences',
              'Webhook integrations (Stripe, Paddle, LS)',
              'Resend API email delivery',
              'Discount code injection',
              'Campaign performance dashboard',
              'Auto-stop on resubscription',
              '7-day free trial'
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || '#'}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Started Free
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="font-semibold text-white mb-2">{faq.q}</h3>
              <p className="text-sm text-[#8b949e] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-[#6e7681] mt-10">
          &copy; {new Date().getFullYear()} ChurnGuard. Built for SaaS teams who hate losing customers.
        </p>
      </section>
    </main>
  )
}
