"use client";

import { useState, useMemo } from "react";
import type { TransactionMode } from "@/types/property";
import { formatPHP } from "@/lib/format";

interface CostEstimatorProps {
  mode: TransactionMode;
  pricePhp: number;
  minimumLeaseMonths?: number;
}

/**
 * Philippine Real Estate Financial Clarity Component:
 * - Buy: Interactive PHP Mortgage Amortization Estimator
 * - Rent: Interactive Executive Lease Move-In Summary
 */
export function CostEstimator({
  mode,
  pricePhp,
  minimumLeaseMonths = 12,
}: CostEstimatorProps) {
  // Buy state
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [interestRate, setInterestRate] = useState(7.25);
  const [loanYears, setLoanYears] = useState(15);

  // Rent state
  const [leaseMonths, setLeaseMonths] = useState(minimumLeaseMonths);

  const mortgage = useMemo(() => {
    const downPayment = Math.round(pricePhp * (downPaymentPct / 100));
    const principal = pricePhp - downPayment;
    const monthlyRate = interestRate / 100 / 12;
    const totalMonths = loanYears * 12;

    if (monthlyRate === 0) {
      return {
        downPayment,
        principal,
        monthlyPayment: Math.round(principal / totalMonths),
      };
    }

    const factor = Math.pow(1 + monthlyRate, totalMonths);
    const monthlyPayment = Math.round(
      (principal * (monthlyRate * factor)) / (factor - 1)
    );

    return { downPayment, principal, monthlyPayment };
  }, [pricePhp, downPaymentPct, interestRate, loanYears]);

  if (mode === "rent") {
    const securityDeposit = pricePhp * 2;
    const advanceRent = pricePhp * 2;
    const initialMoveIn = securityDeposit + advanceRent;
    const totalContractValue = pricePhp * leaseMonths;

    return (
      <div className="border border-hairline bg-subtle p-6 sm:p-8">
        <span className="eyebrow-rule">Executive Lease Estimator</span>
        <h2 className="mt-4 font-serif text-[28px] font-normal text-ink">
          Illustrative Move-In &amp; Lease Summary
        </h2>
        <p className="mt-2 text-[14px] text-ink-secondary">
          Standard Metro Manila executive lease structure (2 months security
          deposit + 2 months advance rent).
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {[12, 24].map((months) => (
            <button
              key={months}
              type="button"
              onClick={() => setLeaseMonths(months)}
              aria-pressed={leaseMonths === months}
              className={`min-h-[40px] rounded-[2px] border px-4 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                leaseMonths === months
                  ? "border-olive bg-olive text-surface"
                  : "border-hairline bg-surface text-ink-secondary hover:border-ink hover:text-ink"
              }`}
            >
              {months}-Month Term
            </button>
          ))}
        </div>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-hairline pt-6 sm:grid-cols-2">
          <div className="border border-hairline bg-surface p-4">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Monthly Lease Rate
            </dt>
            <dd className="mt-1 text-[20px] font-medium tabular-nums text-ink">
              {formatPHP(pricePhp)}
            </dd>
          </div>
          <div className="border border-hairline bg-surface p-4">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Illustrative Move-In (2+2)
            </dt>
            <dd className="mt-1 text-[20px] font-medium tabular-nums text-olive">
              {formatPHP(initialMoveIn)}
            </dd>
          </div>
          <div className="border border-hairline bg-surface p-4">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Security Deposit (2 Months)
            </dt>
            <dd className="mt-1 text-[16px] font-medium tabular-nums text-ink">
              {formatPHP(securityDeposit)}
            </dd>
          </div>
          <div className="border border-hairline bg-surface p-4">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
              Total {leaseMonths}-Month Contract
            </dt>
            <dd className="mt-1 text-[16px] font-medium tabular-nums text-ink">
              {formatPHP(totalContractValue)}
            </dd>
          </div>
        </dl>

        <p className="mt-4 text-[12px] text-ink-muted">
          Illustrative demonstration figures only. Final lease terms,
          association dues, and corporate invoicing are confirmed privately.
        </p>
      </div>
    );
  }

  return (
    <div className="border border-hairline bg-subtle p-6 sm:p-8">
      <span className="eyebrow-rule">PHP Financing Clarity</span>
      <h2 className="mt-4 font-serif text-[28px] font-normal text-ink">
        Indicative Mortgage Estimator
      </h2>
      <p className="mt-2 text-[14px] text-ink-secondary">
        Adjust equity down payment, Philippine bank interest rate, and term to
        estimate monthly amortization.
      </p>

      {/* Live Output Strip */}
      <div className="mt-6 grid grid-cols-1 gap-4 border border-hairline bg-surface p-5 sm:grid-cols-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-bronze">
            Est. Monthly Amortization
          </p>
          <p className="mt-1 text-[24px] font-medium tabular-nums text-ink">
            {formatPHP(mortgage.monthlyPayment)}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
            Down Payment ({downPaymentPct}%)
          </p>
          <p className="mt-1 text-[17px] font-medium tabular-nums text-ink">
            {formatPHP(mortgage.downPayment)}
          </p>
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-muted">
            Loan Principal
          </p>
          <p className="mt-1 text-[17px] font-medium tabular-nums text-ink">
            {formatPHP(mortgage.principal)}
          </p>
        </div>
      </div>

      {/* Controls */}
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-3">
        {/* Down Payment */}
        <div>
          <div className="flex items-center justify-between text-[12px]">
            <label
              htmlFor="calc-downpayment"
              className="font-semibold uppercase tracking-[0.1em] text-ink-secondary"
            >
              Down Payment
            </label>
            <span className="font-medium tabular-nums text-ink">
              {downPaymentPct}%
            </span>
          </div>
          <input
            id="calc-downpayment"
            type="range"
            min={10}
            max={50}
            step={5}
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Number(e.target.value))}
            className="mt-3 w-full accent-olive cursor-pointer"
          />
        </div>

        {/* Interest Rate */}
        <div>
          <div className="flex items-center justify-between text-[12px]">
            <label
              htmlFor="calc-interest"
              className="font-semibold uppercase tracking-[0.1em] text-ink-secondary"
            >
              Annual Rate
            </label>
            <span className="font-medium tabular-nums text-ink">
              {interestRate.toFixed(2)}%
            </span>
          </div>
          <input
            id="calc-interest"
            type="range"
            min={5.5}
            max={10.5}
            step={0.25}
            value={interestRate}
            onChange={(e) => setInterestRate(Number(e.target.value))}
            className="mt-3 w-full accent-olive cursor-pointer"
          />
        </div>

        {/* Loan Term */}
        <div>
          <label
            htmlFor="calc-term"
            className="block text-[12px] font-semibold uppercase tracking-[0.1em] text-ink-secondary"
          >
            Loan Term
          </label>
          <select
            id="calc-term"
            value={loanYears}
            onChange={(e) => setLoanYears(Number(e.target.value))}
            className="mt-2 h-10 w-full rounded-[2px] border border-hairline bg-surface px-3 text-[14px] tabular-nums text-ink focus:border-ink focus:outline-none cursor-pointer"
          >
            {[5, 10, 15, 20].map((yr) => (
              <option key={yr} value={yr}>
                {yr} Years
              </option>
            ))}
          </select>
        </div>
      </div>

      <p className="mt-5 text-[12px] text-ink-muted">
        Indicative demonstration estimate only—excludes transfer taxes, MRI,
        fire insurance, and bank-specific fixed-rate repricing periods.
      </p>
    </div>
  );
}
