// ─── Types ───────────────────────────────────────────────────────────────────

interface Message {
  role: "lead" | "agent";
  text: string;
  timestamp?: string;
}

interface ConversationDisplayProps {
  headline: string;
  subhead?: string;
  messages: Message[];
  callouts: string[];
}

// ─── ConversationDisplay ─────────────────────────────────────────────────────

export function ConversationDisplay({
  headline = "A real qualification conversation. In Hinglish.",
  subhead = "This is what a lead receives within 60 seconds of enquiring.",
  messages = [
    {
      role: "lead",
      text: "Hi, saw your property on MagicBricks. Is the 2BHK available?",
    },
    {
      role: "agent",
      text: "Namaste! Main राधिका hoon, Pinnacle Heights ki taraf se. Aapne 2BHK ke liye enquiry ki thi \u2014 kya abhi baat kar sakte hain?",
      timestamp: "11:01pm",
    },
    {
      role: "lead",
      text: "Haan, batao",
    },
    {
      role: "agent",
      text: "Budget roughly kitna hai aapka? 40\u201360 lakh ya usse zyada?",
      timestamp: "11:01pm",
    },
    {
      role: "lead",
      text: "45\u201355 lakh ke beech",
    },
    {
      role: "agent",
      text: "Perfect. Self-use ke liye hai ya investment?",
      timestamp: "11:02pm",
    },
    {
      role: "lead",
      text: "Self-use. Hum shift hone wale hain 6 months mein.",
    },
    {
      role: "agent",
      text: "Samajh gaya. Main aapko kal Amit ji se connect karti hoon jo aapko available units ke baare mein detail mein batayenge. Subah 10\u201311 baje suit karega?",
      timestamp: "11:02pm",
    },
    {
      role: "lead",
      text: "Haan, theek hai",
    },
  ],
  callouts = [
    "Asked only 3 questions \u2014 no interrogation",
    "Stayed in Hinglish throughout",
    "Booked next step without pushing",
  ],
}: Partial<ConversationDisplayProps> = {}) {
  return (
    <>
      {/* Section header */}
      <div className="mb-10">
        <h2 className="text-[22px] lg:text-[28px] font-medium text-text-primary leading-[1.25]">
          {headline}
        </h2>
        {subhead && (
          <p className="text-[15px] text-text-tertiary mt-2">{subhead}</p>
        )}
      </div>

      {/* Conversation bubbles */}
      <div className="max-w-lg mx-auto">
        <div className="rounded-xl bg-surface-secondary p-4 sm:p-6 flex flex-col gap-3">
          {messages.map((msg, i) => {
            const isAgent = msg.role === "agent";

            return (
              <div
                key={i}
                className={`flex ${isAgent ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] px-3 py-2 text-[14px] leading-[1.65] text-text-primary shadow-sm ${
                    isAgent
                      ? "bg-surface-teal-mid rounded-[12px] rounded-tr-[4px]"
                      : "bg-surface-primary rounded-[12px] rounded-tl-[4px]"
                  }`}
                >
                  {msg.text}
                  {msg.timestamp && (
                    <span className="block text-[11px] text-text-tertiary mt-1 text-right">
                      {msg.timestamp} ✓✓
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Callouts */}
      <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-6 mt-8">
        {callouts.map((callout, i) => (
          <div
            key={i}
            className="flex items-center gap-2 text-[13px] text-text-secondary"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cta-primary-bg shrink-0" />
            {callout}
          </div>
        ))}
      </div>
    </>
  );
}
