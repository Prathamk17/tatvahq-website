import { Button } from "@/components/ui/Button";

export function MobileCTABar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 flex h-16 items-center gap-2 border-t border-border-default bg-surface-primary px-4 md:hidden">
      <Button
        variant="whatsapp"
        size="compact"
        href="https://wa.me/"
        className="flex-1"
        ariaLabel="Chat on WhatsApp"
      >
        <svg
          className="h-4 w-4 shrink-0"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm.029 18.88a9.926 9.926 0 01-4.744-1.202L3 18.87l1.222-4.185A9.929 9.929 0 0112.029 2.1C17.525 2.1 22 6.575 22 12.071s-4.475 9.809-9.971 9.809z" />
        </svg>
        WhatsApp
      </Button>
      <Button
        variant="primary"
        size="compact"
        href="/demo"
        className="flex-1"
        ariaLabel="Book a call"
      >
        Book a call
      </Button>
    </div>
  );
}
