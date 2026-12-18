import { services } from "@/content/services";
import type { ServiceId } from "@/content/types";

export function ServiceMark({
  id,
  label,
}: {
  id: ServiceId;
  label: string;
}) {
  const service = services[id];
  return (
    <figure className="service-mark">
      {/* Official architecture icon, shown at its own size and colors. */}
      {/* Official artwork stays unmodified, so the image optimizer is not used. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={service.icon} alt="" width={64} height={64} />
      <figcaption className="sketch-label">{label}</figcaption>
    </figure>
  );
}
