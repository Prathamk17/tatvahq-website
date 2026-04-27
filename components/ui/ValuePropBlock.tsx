import { cn } from "@/lib/utils";

// ─── Props ───────────────────────────────────────────────────────────────────

export interface ValuePropBlockProps {
  headline: string;
  body: string;
  proofPoint: string;
  className?: string;
}

// ─── ValuePropBlock ───────────────────────────────────────────────────────────

export function ValuePropBlock({
  headline,
  body,
  proofPoint,
  className,
}: ValuePropBlockProps) {
  return (
    <div className={cn("flex flex-col gap-4", className)}>

      <h3 className="text-[20px] font-medium leading-[1.2] tracking-[-0.01em] text-valueProp-headline">
        {headline}
      </h3>

      <p className="text-[15px] font-normal leading-[1.65] text-valueProp-body">
        {body}
      </p>

      <div className="border-l-2 border-valueProp-proofBorder pl-3">
        <p className="text-[14px] italic font-normal text-valueProp-proof">
          {proofPoint}
        </p>
      </div>

    </div>
  );
}
