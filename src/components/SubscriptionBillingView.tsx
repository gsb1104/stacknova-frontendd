import { useState } from 'react';
import { CheckCircle2, Download } from 'lucide-react';
import { PLAN_CATALOG } from '../data/defaults';
import { AppRoute, BillingCycle, InvoiceRecord, PlanId } from '../types';
import { SettingsTabsHeader } from './SettingsTabsHeader';

interface SubscriptionBillingViewProps {
  selectedPlan: PlanId;
  billingCycle: BillingCycle;
  invoices: InvoiceRecord[];
  onChangePlan: (plan: PlanId) => void;
  onChangeBillingCycle: (cycle: BillingCycle) => void;
  onNavigate: (route: AppRoute) => void;
}

export function SubscriptionBillingView({
  selectedPlan,
  billingCycle,
  invoices,
  onChangePlan,
  onChangeBillingCycle,
  onNavigate,
}: SubscriptionBillingViewProps) {
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const handleDownloadInvoice = (invoice: InvoiceRecord) => {
    const content = [
      `StackNova Receipt ${invoice.id}`,
      `Date: ${invoice.date}`,
      `Description: ${invoice.description}`,
      `Amount: ${invoice.amount}`,
      `Status: ${invoice.status}`,
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${invoice.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
    setDownloadedId(invoice.id);
    window.setTimeout(() => setDownloadedId(null), 2500);
  };

  return (
    <div className="flex flex-col gap-6 view-enter pb-8">
      <SettingsTabsHeader
        activeRoute="settings-subscription"
        onNavigate={onNavigate}
        title="Subscription & Billing"
        description="Review your verified student plan, workspace usage quotas, and billing history."
        actions={
          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex items-center p-1 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant"
          >
            <button
              type="button"
              aria-pressed={billingCycle === 'monthly'}
              onClick={() => onChangeBillingCycle('monthly')}
              className={`px-3 py-1 rounded-xs font-label text-[12px] font-medium transition-colors ${
                billingCycle === 'monthly'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary shadow-xs'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={billingCycle === 'annual'}
              onClick={() => onChangeBillingCycle('annual')}
              className={`px-3 py-1 rounded-xs font-label text-[12px] font-medium transition-colors ${
                billingCycle === 'annual'
                  ? 'bg-light-surface-container-lowest dark:bg-dark-surface-container-high text-light-primary dark:text-dark-primary shadow-xs'
                  : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
              }`}
            >
              Annual (-25%)
            </button>
          </div>
        }
      />

      {/* Current Usage Summary */}
      <section
        aria-labelledby="usage-heading"
        className="sn-card p-6 rounded-md flex flex-col gap-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-light-outline-variant dark:border-dark-outline-variant">
          <div>
            <h2
              id="usage-heading"
              className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface"
            >
              Current Workspace Usage
            </h2>
            <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              Stanford University verification active through June 2027.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 text-light-success dark:text-dark-success font-label text-[12px] font-semibold self-start sm:self-center">
            <CheckCircle2 className="w-4 h-4" strokeWidth={2} />
            <span>Student Waiver Applied</span>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-3.5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Course Workspaces
              </span>
              <span className="font-mono font-semibold tabular-nums">5 / Unlimited</span>
            </div>
            <div className="h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#006A61] to-[#11998E] dark:from-[#5CE0D2] dark:to-[#29A195] rounded-full w-[22%]" />
            </div>
          </div>

          <div className="p-3.5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Synced Materials
              </span>
              <span className="font-mono font-semibold tabular-nums">157 items</span>
            </div>
            <div className="h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#3525CD] to-[#6366F1] dark:from-[#B4B0FF] dark:to-[#818CF8] rounded-full w-[48%]" />
            </div>
          </div>

          <div className="p-3.5 rounded-sm bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-label text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Archive Storage
              </span>
              <span className="font-mono font-semibold tabular-nums">4.2 / 50 GB</span>
            </div>
            <div className="h-2 rounded-full bg-light-surface-container-high dark:bg-dark-surface-container-high overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#3525CD] to-[#6366F1] dark:from-[#B4B0FF] dark:to-[#818CF8] rounded-full w-[8%]" />
            </div>
          </div>
        </div>
      </section>

      {/* Plans Comparison */}
      <section aria-label="Available plans" className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PLAN_CATALOG.map((plan) => {
          const isCurrent = selectedPlan === plan.id;
          const rawPrice = billingCycle === 'monthly' ? plan.monthlyPrice : plan.annualPrice;
          const displayPrice = plan.id === 'pro' ? '$0' : `$${rawPrice}`;

          return (
            <div
              key={plan.id}
              className={`sn-card p-6 rounded-md flex flex-col justify-between gap-5 transition-all ${
                isCurrent
                  ? 'ring-2 ring-light-primary/60 dark:ring-dark-primary/60 border-transparent'
                  : 'hover:border-light-outline dark:hover:border-dark-outline'
              }`}
            >
              <div className="flex flex-col gap-3">
                <div>
                  <h3 className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                    {plan.name}
                  </h3>
                  <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {plan.audience}
                  </p>
                </div>

                <div className="flex items-baseline gap-1.5">
                  <span className="font-headline text-[32px] font-bold tracking-tight tabular-nums text-light-on-surface dark:text-dark-on-surface">
                    {displayPrice}
                  </span>
                  <span className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    / month
                  </span>
                  {plan.id === 'pro' && (
                    <span className="font-mono text-[12px] line-through text-light-on-surface-variant dark:text-dark-on-surface-variant ml-1">
                      ${rawPrice}
                    </span>
                  )}
                </div>

                <p className="font-body text-[13px] leading-[19px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {plan.summary}
                </p>

                <dl className="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2 text-[12px]">
                  {plan.limits.map((limit) => (
                    <div key={limit.label} className="flex items-center justify-between gap-2">
                      <dt className="text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {limit.label}
                      </dt>
                      <dd className="font-mono font-semibold tabular-nums text-light-on-surface dark:text-dark-on-surface">
                        {limit.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <button
                type="button"
                disabled={isCurrent}
                onClick={() => onChangePlan(plan.id)}
                className={`w-full py-2.5 rounded-sm font-label text-[12px] font-semibold transition-all ${
                  isCurrent
                    ? 'bg-light-primary/10 dark:bg-dark-primary/15 text-light-primary dark:text-dark-primary cursor-default'
                    : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm hover:opacity-95'
                }`}
              >
                {isCurrent ? 'Current Plan' : `Switch to ${plan.name}`}
              </button>
            </div>
          );
        })}
      </section>

      {/* Billing History */}
      <section
        aria-labelledby="invoices-heading"
        className="sn-card p-6 rounded-md flex flex-col gap-4"
      >
        <h2
          id="invoices-heading"
          className="font-title text-[16px] font-semibold text-light-on-surface dark:text-dark-on-surface"
        >
          Billing History
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-light-outline-variant dark:border-dark-outline-variant text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <th className="py-2.5 pr-4 font-medium">Invoice</th>
                <th className="py-2.5 px-4 font-medium">Date</th>
                <th className="py-2.5 px-4 font-medium">Description</th>
                <th className="py-2.5 px-4 font-medium text-right">Amount</th>
                <th className="py-2.5 pl-4 font-medium text-right">Receipt</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/80 dark:divide-dark-outline-variant text-[13px]">
              {invoices.map((inv) => (
                <tr key={inv.id} className="hover:bg-light-surface-container-low/50 dark:hover:bg-dark-surface-container/50 transition-colors">
                  <td className="py-3.5 pr-4 font-mono text-[12px] tabular-nums">{inv.id}</td>
                  <td className="py-3.5 px-4 whitespace-nowrap text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {inv.date}
                  </td>
                  <td className="py-3.5 px-4 text-light-on-surface dark:text-dark-on-surface">
                    {inv.description}
                  </td>
                  <td className="py-3.5 px-4 text-right font-mono tabular-nums">
                    {inv.amount} · {inv.status}
                  </td>
                  <td className="py-3.5 pl-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleDownloadInvoice(inv)}
                      className="inline-flex items-center gap-1 font-label text-[12px] font-semibold text-light-primary dark:text-dark-primary hover:underline"
                    >
                      <Download className="w-3.5 h-3.5" strokeWidth={1.85} />
                      <span>{downloadedId === inv.id ? 'Downloaded' : 'Download'}</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
