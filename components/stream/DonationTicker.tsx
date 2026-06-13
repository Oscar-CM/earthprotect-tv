import { Heart } from "lucide-react";

const MESSAGES = [
  "Conservation works best when we come together - every voice and every action counts.",
  "Your support helps fund ranger patrols, anti-poaching units, and habitat restoration across Africa.",
  "Endangered species need us now. Consider donating to a conservation organization protecting the wildlife you see today.",
  "Small contributions add up. Donate what you can to help safeguard Africa's national parks for future generations.",
  "Protecting our planet is a shared responsibility - support the conservationists working on the front lines.",
  "Every donation helps preserve the ecosystems and species that make our planet extraordinary.",
];

interface DonationTickerProps {
  speaking: boolean;
}

export function DonationTicker({ speaking }: DonationTickerProps) {
  const track = MESSAGES.join("        •        ");

  return (
    <div className="absolute inset-x-0 bottom-0 z-40 overflow-hidden border-t border-emerald-400/30 bg-emerald-950/85 py-2 backdrop-blur">
      <div
        className="animate-ticker flex w-max whitespace-nowrap text-xs font-medium text-emerald-100"
        style={{ animationPlayState: speaking ? "running" : "paused" }}
      >
        {[0, 1].map((copy) => (
          <span key={copy} className="flex items-center pr-12">
            <Heart className="mr-2 h-3.5 w-3.5 shrink-0 text-rose-400" />
            {track}
          </span>
        ))}
      </div>
    </div>
  );
}
