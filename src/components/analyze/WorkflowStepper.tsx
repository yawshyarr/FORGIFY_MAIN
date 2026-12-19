"use client";

interface WorkflowStepperProps {
  currentStep: "upload" | "scanning" | "report";
}

const STEPS = [
  { id: "upload", step: "1", title: "Select Document", desc: "Upload or pick a sample" },
  { id: "scanning", step: "2", title: "AI Forensics Scan", desc: "Pixel, font & metadata audit" },
  { id: "report", step: "3", title: "Authenticity Report", desc: "Verdict & visual proof" },
] as const;

export function WorkflowStepper({ currentStep }: WorkflowStepperProps) {
  const getStatus = (stepId: typeof STEPS[number]["id"]) => {
    if (currentStep === stepId) return "current";
    if (currentStep === "report") return "completed";
    if (currentStep === "scanning" && stepId === "upload") return "completed";
    return "upcoming";
  };

  return (
    <nav aria-label="Workflow progress" className="w-full">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {STEPS.map((s, idx) => {
          const status = getStatus(s.id);
          const isCurrent = status === "current";
          const isCompleted = status === "completed";

          return (
            <div
              key={s.id}
              className={`relative flex items-center gap-3.5 rounded-xl border p-3.5 transition-all duration-300 ${
                isCurrent
                  ? "border-[#38bdf8]/40 bg-[#121824] shadow-[0_0_20px_rgba(56,189,248,0.1)]"
                  : isCompleted
                  ? "border-[#10b981]/30 bg-[#0F1713]"
                  : "border-[#1E2127] bg-[#101216]/60 opacity-60"
              }`}
            >
              {/* Step indicator circle */}
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-[13px] font-semibold transition-colors ${
                  isCurrent
                    ? "bg-[#38bdf8] text-[#0A0B0D] shadow-[0_0_12px_rgba(56,189,248,0.4)]"
                    : isCompleted
                    ? "bg-[#10b981] text-[#0A0B0D]"
                    : "border border-[#2A2E37] bg-[#16181D] text-[#7B818B]"
                }`}
              >
                {isCompleted ? (
                  <svg viewBox="0 0 16 16" className="h-4 w-4 stroke-current stroke-[2.4]" fill="none">
                    <path d="M3.5 8.5l3 3 6-6" />
                  </svg>
                ) : (
                  s.step
                )}
              </div>

              {/* Step text */}
              <div className="min-w-0">
                <p
                  className={`text-[13px] font-medium leading-none ${
                    isCurrent ? "text-[#E6E8EB]" : isCompleted ? "text-[#E6E8EB]" : "text-[#7B818B]"
                  }`}
                >
                  {s.title}
                </p>
                <p className="mt-1 text-[11.5px] text-[#7B818B] truncate">{s.desc}</p>
              </div>

              {/* Right connector arrow on desktop */}
              {idx < STEPS.length - 1 ? (
                <div className="hidden sm:block absolute -right-2 top-1/2 -translate-y-1/2 z-10">
                  <svg viewBox="0 0 12 12" className="h-3 w-3 text-[#2A2E37] fill-current">
                    <path d="M4 2l4 4-4 4" />
                  </svg>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </nav>
  );
}
