const steps = [
  {
    number: 1,
    title: "Contribute up to $7,500 to a Traditional IRA",
    description: "The backdoor assumes you don't deduct this. Whether you could is a separate rule from the Roth income limit.",
  },
  {
    number: 2,
    title: "Convert the Traditional IRA to a Roth IRA",
    description:
      "Move the funds into your Roth account. If you didn't deduct the contribution and have no other pre-tax IRA money, there's usually little to no tax owed on conversion.",
  },
  {
    number: 3,
    title: "Report the conversion on Form 8606",
    description: "This tells the IRS the contribution was non-deductible, so you don't get taxed twice.",
  },
  {
    number: 4,
    title: "Enjoy tax-free growth",
    description: "Once in the Roth, your money can generally be withdrawn tax-free after you reach 59½ and meet the 5-year rule.",
  },
];

export default function BackdoorRothSteps() {
  return (
    <div
      className="not-prose"
      style={{
        background: "linear-gradient(135deg, rgba(99,102,241,0.08) 0%, rgba(139,92,246,0.08) 100%)",
        border: "1px solid rgba(99,102,241,0.2)",
        borderRadius: "16px",
        padding: "1.5rem 2rem",
        margin: "2rem 0",
      }}
    >
      <div className="mb-4 text-xs font-semibold tracking-wider text-indigo-400 uppercase">The Backdoor Roth Process</div>
      <ol className="m-0 flex list-none flex-col gap-3 p-0">
        {steps.map((step) => (
          <li key={step.number} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-500 text-xs font-bold text-white">
              {step.number}
            </span>
            <div>
              <div className="text-sm leading-snug font-semibold sm:text-[0.95rem]">{step.title}</div>
              <div className="mt-0.5 text-xs leading-snug text-slate-500 sm:text-sm dark:text-slate-400">{step.description}</div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
