import { services } from "@/content/services";
import type { Dialect, ServiceId } from "@/content/types";

type MapItem = { from: string; to: string };

const scenes: Record<string, { title: string; maps: MapItem[] }> = {
  "iam:general": {
    title: "The front desk",
    maps: [
      { from: "Person asking", to: "IAM user" },
      { from: "Front desk and list", to: "Policy" },
      { from: "Open or shut", to: "Allow or deny" },
    ],
  },
  "iam:data-engineer": {
    title: "The guard",
    maps: [
      { from: "ID card", to: "IAM user" },
      { from: "Team", to: "IAM group" },
      { from: "Visitor pass", to: "IAM role" },
      { from: "Never on the list", to: "Explicit deny" },
    ],
  },
  "s3:general": {
    title: "The locked storeroom",
    maps: [
      { from: "The room", to: "Bucket" },
      { from: "Any box", to: "Object" },
      { from: "Label on the box", to: "Key" },
      { from: "The lock", to: "Private by default" },
    ],
  },
  "s3:data-engineer": {
    title: "The cabinet",
    maps: [
      { from: "Cabinet name", to: "Bucket" },
      { from: "The paper", to: "Object" },
      { from: "Shelf label", to: "Key" },
      { from: "The lock", to: "Block Public Access" },
    ],
  },
  "glue:general": {
    title: "The library",
    maps: [
      { from: "The cards", to: "Data Catalog" },
      { from: "Person writing cards", to: "Crawler" },
      { from: "Work order", to: "Job" },
      { from: "Books stay on the shelf", to: "Data stays in the store" },
    ],
  },
  "glue:data-engineer": {
    title: "The washing machine",
    maps: [
      { from: "The dial you set", to: "Your script" },
      { from: "The machine", to: "Glue job" },
      { from: "It stops", to: "Workers are released" },
    ],
  },
};

export function AnalogyBridge({
  serviceId,
  dialect,
  text,
}: {
  serviceId: ServiceId;
  dialect: Dialect;
  text: string;
}) {
  const scene = scenes[`${serviceId}:${dialect}`];
  const service = services[serviceId];

  return (
    <div className="analogy">
      <figure className="analogy-scene">
        <Scene serviceId={serviceId} dialect={dialect} />
        <figcaption className="sketch-label">{scene.title}</figcaption>
      </figure>
      <ul className="analogy-map">
        <li className="analogy-service">
          {/* Official architecture icon, shown at its own colors. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={service.icon} alt="" width={22} height={22} />
          <span>{service.name}</span>
        </li>
        {scene.maps.map((item) => (
          <li key={item.from}>
            <span>{item.from}</span>
            <span aria-hidden="true">→</span>
            <strong>{item.to}</strong>
          </li>
        ))}
      </ul>
      <p>{text}</p>
    </div>
  );
}

function Scene({ serviceId, dialect }: { serviceId: ServiceId; dialect: Dialect }) {
  if (serviceId === "iam" && dialect === "general") return <FrontDesk />;
  if (serviceId === "iam") return <Guard />;
  if (serviceId === "s3" && dialect === "general") return <Storeroom />;
  if (serviceId === "s3") return <Cabinet />;
  if (serviceId === "glue" && dialect === "general") return <Library />;
  return <Washer />;
}

function Label({ x, y, children }: { x: string; y: string; children: string }) {
  return (
    <text x={Number(x)} y={Number(y)} fill="currentColor" fontSize="15" fontFamily="Virgil, cursive" textAnchor="middle">
      {children}
    </text>
  );
}

function FrontDesk() {
  return (
    <svg viewBox="0 0 900 340" role="img" aria-label="A person asks at a front desk. The clerk checks a list, then the door opens or stays shut.">
      <path d="M24 250 H876" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="120" cy="92" r="30" fill="var(--raised)" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="109" cy="88" r="2" fill="currentColor" />
      <circle cx="131" cy="88" r="2" fill="currentColor" />
      <path d="M110 100 Q120 108 130 100" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M78 230 C82 150, 158 150, 164 230" fill="var(--raised)" stroke="currentColor" strokeWidth="2.4" />
      <path d="M158 168 H230" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M210 150 L236 168 L214 184" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <rect x="250" y="168" width="280" height="16" rx="3" fill="var(--raised)" stroke="currentColor" strokeWidth="2.4" />
      <rect x="270" y="184" width="240" height="66" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="360" cy="128" r="20" fill="var(--raised)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M332 168 C336 142, 384 142, 388 168" fill="var(--raised)" stroke="currentColor" strokeWidth="2.2" />
      <rect x="430" y="78" width="72" height="96" rx="4" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M444 100 H488 M444 116 H480 M444 132 H470" stroke="currentColor" strokeWidth="1.8" />
      <path d="M444 148 H462" stroke="currentColor" strokeWidth="2.2" />
      <path d="M470 148 H488" stroke="currentColor" strokeWidth="2.2" />
      <rect x="620" y="48" width="150" height="202" rx="6" fill="var(--raised)" stroke="currentColor" strokeWidth="2.4" />
      <rect x="636" y="64" width="92" height="170" rx="3" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="714" cy="154" r="5" fill="currentColor" />
      <Label x="120" y="292">Person asking</Label>
      <Label x="390" y="292">Front desk and list</Label>
      <Label x="695" y="292">Open or shut</Label>
    </svg>
  );
}

function Guard() {
  return (
    <svg viewBox="0 0 900 340" role="img" aria-label="A guard checks an ID card, a team, and a visitor pass against a list that can say never.">
      <path d="M24 248 H876" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="100" cy="96" r="24" fill="var(--raised)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M66 200 C70 140, 130 140, 136 200" fill="var(--raised)" stroke="currentColor" strokeWidth="2.2" />
      <rect x="108" y="128" width="46" height="32" rx="3" fill="var(--paper)" stroke="currentColor" strokeWidth="2" />
      <circle cx="122" cy="144" r="6" fill="var(--raised)" stroke="currentColor" strokeWidth="1.4" />
      <path d="M134 140 H148 M134 150 H146" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="250" cy="108" r="16" fill="var(--raised)" stroke="currentColor" strokeWidth="2" />
      <circle cx="286" cy="108" r="16" fill="var(--raised)" stroke="currentColor" strokeWidth="2" />
      <circle cx="322" cy="108" r="16" fill="var(--raised)" stroke="currentColor" strokeWidth="2" />
      <path d="M220 196 C228 150, 352 150, 360 196" fill="var(--raised)" stroke="currentColor" strokeWidth="2.2" />
      <rect x="430" y="86" width="58" height="78" rx="4" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M444 108 H474 M444 124 H466" stroke="currentColor" strokeWidth="1.6" />
      <path d="M459 164 V210" stroke="currentColor" strokeWidth="2" />
      <rect x="620" y="56" width="200" height="150" rx="8" fill="var(--raised)" stroke="currentColor" strokeWidth="2.2" />
      <Label x="720" y="92">ALLOW</Label>
      <Label x="720" y="122">DENY</Label>
      <path d="M660 142 H780" stroke="currentColor" strokeWidth="2" />
      <Label x="720" y="172">Never on the list</Label>
      <Label x="120" y="292">ID card</Label>
      <Label x="290" y="292">Team</Label>
      <Label x="460" y="292">Visitor pass</Label>
      <Label x="720" y="292">The list</Label>
    </svg>
  );
}

function Storeroom() {
  return (
    <svg viewBox="0 0 900 340" role="img" aria-label="A locked storeroom holds a photo, a backup, and a video. Each box has a label.">
      <rect x="70" y="36" width="760" height="230" rx="10" fill="var(--raised)" stroke="currentColor" strokeWidth="2.4" />
      <rect x="40" y="70" width="70" height="160" rx="4" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="92" cy="154" r="4" fill="currentColor" />
      <rect x="250" y="24" width="40" height="28" rx="4" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M258 24 V12 a12 12 0 0 1 24 0 V24" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="270" cy="38" r="3" fill="currentColor" />
      <rect x="160" y="110" width="130" height="90" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="255" cy="132" r="8" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M174 176 L198 152 L218 166 L242 146 L276 176" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <Label x="225" y="188">photo</Label>
      <rect x="340" y="96" width="140" height="104" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <ellipse cx="410" cy="140" rx="28" ry="16" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <ellipse cx="410" cy="140" rx="10" ry="16" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <Label x="410" y="186">backup</Label>
      <rect x="530" y="118" width="130" height="82" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M578 146 L608 162 L578 178 Z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <Label x="595" y="188">video</Label>
      <Label x="270" y="78">The lock</Label>
      <Label x="450" y="300">The room. Any box. The label is the key.</Label>
    </svg>
  );
}

function Cabinet() {
  return (
    <svg viewBox="0 0 900 340" role="img" aria-label="A named cabinet holds a paper on a labeled shelf, and a lock keeps strangers out.">
      <rect x="250" y="28" width="280" height="240" rx="8" fill="var(--raised)" stroke="currentColor" strokeWidth="2.4" />
      <path d="M250 108 H530 M250 188 H530" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="500" cy="68" r="6" fill="var(--paper)" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="500" cy="148" r="6" fill="var(--paper)" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="500" cy="228" r="6" fill="var(--paper)" stroke="currentColor" strokeWidth="1.8" />
      <rect x="290" y="124" width="90" height="48" fill="var(--paper)" stroke="currentColor" strokeWidth="2" />
      <path d="M304 140 H366 M304 154 H350" stroke="currentColor" strokeWidth="1.6" />
      <rect x="600" y="70" width="42" height="32" rx="4" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M610 70 V58 a10 10 0 0 1 22 0 V70" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <Label x="390" y="20">raw-data</Label>
      <Label x="430" y="154">sales/2026</Label>
      <Label x="700" y="96">Lock</Label>
      <Label x="390" y="308">Cabinet name, paper, shelf label</Label>
    </svg>
  );
}

function Library() {
  return (
    <svg viewBox="0 0 900 340" role="img" aria-label="A person writes catalog cards for books that stay on the shelves. A work order sits on the table.">
      <rect x="40" y="40" width="250" height="36" fill="var(--raised)" stroke="currentColor" strokeWidth="2.2" />
      <rect x="40" y="90" width="250" height="36" fill="var(--raised)" stroke="currentColor" strokeWidth="2.2" />
      <rect x="40" y="140" width="250" height="36" fill="var(--raised)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M58 40 V76 M86 40 V76 M114 40 V76 M150 90 V126 M190 90 V126 M70 140 V176 M120 140 V176 M170 140 V176" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="430" cy="120" r="24" fill="var(--raised)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M392 210 C398 156, 462 156, 468 210" fill="var(--raised)" stroke="currentColor" strokeWidth="2.2" />
      <rect x="470" y="100" width="54" height="40" fill="var(--paper)" stroke="currentColor" strokeWidth="2" />
      <path d="M480 116 H512 M480 128 H504" stroke="currentColor" strokeWidth="1.6" />
      <rect x="620" y="70" width="180" height="120" rx="6" fill="var(--raised)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M642 98 H778 M642 118 H750 M642 138 H760" stroke="currentColor" strokeWidth="1.8" />
      <Label x="165" y="230">Books stay here</Label>
      <Label x="450" y="250">Writing the cards</Label>
      <Label x="710" y="230">Work order</Label>
      <Label x="450" y="308">Cards, writer, order. Books do not move.</Label>
    </svg>
  );
}

function Washer() {
  return (
    <svg viewBox="0 0 900 340" role="img" aria-label="A washing machine runs the cycle you set, then it stops.">
      <rect x="80" y="120" width="120" height="90" rx="6" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="120" cy="158" r="14" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="156" cy="170" r="12" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="300" y="36" width="260" height="220" rx="16" fill="var(--raised)" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="430" cy="160" r="70" fill="var(--paper)" stroke="currentColor" strokeWidth="2.4" />
      <circle cx="430" cy="160" r="36" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M410 150 Q430 176 450 150" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="360" cy="72" r="14" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M360 62 V82 M350 72 H370" stroke="currentColor" strokeWidth="1.6" />
      <rect x="680" y="130" width="120" height="70" rx="6" fill="var(--paper)" stroke="currentColor" strokeWidth="2.2" />
      <path d="M700 150 H780 M700 168 H770 M700 186 H760" stroke="currentColor" strokeWidth="1.8" />
      <Label x="140" y="250">Clothes in</Label>
      <Label x="430" y="28">Your dial</Label>
      <Label x="740" y="250">Clothes out</Label>
      <Label x="430" y="308">The machine runs, then it stops</Label>
    </svg>
  );
}
