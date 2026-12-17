import Image from "next/image";
import { PlayTrigger } from "@/components/motion/VideoModal";
import { Icon } from "@/components/ui";

/** The latest message as one compact card: the whole card is a single link that plays it. */
export function LatestMessage({ id, title, className = "" }: { id: string; title: string; className?: string }) {
  return (
    <PlayTrigger
      id={id}
      title={title}
      className={`bw-hover group flex items-center gap-4 rounded-[4px] border border-line-strong bg-surface p-2.5 text-left transition-colors hover:border-accent md:gap-6 md:p-3 ${className}`}
    >
      <span className="relative block aspect-video w-[38%] max-w-[208px] shrink-0 overflow-hidden rounded-[2px] bg-night">
        <Image src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" fill sizes="208px" loading="eager" className="bw object-cover" />
        <span aria-hidden className="absolute inset-0 grid place-items-center">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-accent text-white transition-transform group-hover:scale-110">
            <Icon name="play" className="ml-0.5 h-4 w-4" />
          </span>
        </span>
      </span>
      <span className="min-w-0 flex-1 pr-1 md:pr-3">
        <span className="mono block text-accent-ink">Latest message</span>
        <span className="mt-1 line-clamp-2 text-[16px] font-semibold leading-snug md:text-[18px]">{title}</span>
        <span className="mono-link mt-2 block group-hover:text-accent-ink">Watch now</span>
      </span>
    </PlayTrigger>
  );
}
