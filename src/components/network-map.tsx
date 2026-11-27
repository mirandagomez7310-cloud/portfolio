import { stationIcon } from "./project-display";
import type { CSSProperties } from "react";

type Line = {
  slug?: string;
  label: string;
  status?: string;
  href: string;
  stations: string[];
  color: string;
  colorLight: string;
};

function Diagram({ lines, name, vertical }: { lines: Line[]; name: string; vertical: boolean }) {
  return (
    <svg className={vertical ? "network vertical" : "network horizontal"} role="group" aria-label={name}
      viewBox={vertical ? "0 0 340 912" : "0 0 1120 326"}>
      {lines.map((line, index) => {
        const planned = !line.status;
        const terminusY = planned ? 43 : 149;
        const terminusX = 854;
        const rail = vertical
          ? `M 17 ${planned ? 12 : 22} V ${terminusY + 24}`
          : `M 16 38 H ${terminusX + 40}`;
        return (
          <g key={line.href} className="network-line"
            transform={vertical ? "translate(5 " + (index * 202 + 4) + ")" : "translate(8 " + (index * 63 + 7) + ")"}
            style={{ "--line-night": line.color, "--line-day": line.colorLight } as CSSProperties}>
            <g className="network-lift">
              <path d={rail} stroke="currentColor" strokeWidth={index === 0 ? 12 : 8}
                strokeDasharray={planned ? "4 14" : undefined} fill="none" strokeLinecap="round" />
              {!planned && <path className="rail-draw" d={rail} fill="none" stroke="var(--background)"
                strokeWidth={16} pathLength={1} strokeDasharray="1 1"
                style={{ "--rail-delay": index * 90 + "ms" } as CSSProperties} />}
              {line.stations.map((station, stationIndex) => {
                const x = vertical ? 17 : 116 + stationIndex * 205;
                const y = vertical ? 23 + stationIndex * 33 : 38;
                const Icon = stationIcon(line.slug ?? "", stationIndex);
                return (
                  <g key={station} className="network-station" transform={"translate(" + x + " " + y + ")"}>
                    <rect className="map-plaque" x={-13} y={-13} width={26} height={26} rx={6} />
                    <Icon x={-8} y={-8} size={16} className="map-icon" aria-hidden />
                    <text x={vertical ? 24 : 0} y={vertical ? 5 : -19} textAnchor={vertical ? "start" : "middle"}>{station}</text>
                  </g>
                );
              })}
              <g transform={vertical ? `translate(4 ${terminusY})` : `translate(${terminusX} 8)`}>
                <a href={line.href} tabIndex={0} aria-label={[line.label, line.status].filter(Boolean).join(" · ")}>
                  <rect className={planned ? "planned-terminus" : undefined} width={vertical ? 316 : 246} height={vertical ? 48 : 58} rx={24} />
                  <text x={18} y={line.status ? 20 : 30} className="terminus-name">{line.label}</text>
                  {line.status && <text x={18} y={37} className="terminus-status">{line.status}</text>}
                </a>
              </g>
            </g>
          </g>
        );
      })}
    </svg>
  );
}

export function NetworkMap({ lines, name }: { lines: Line[]; name: string }) {
  return (
    <figure className="network-frame">
        <Diagram lines={lines} name={name} vertical={false} />
        <Diagram lines={lines} name={name} vertical />
    </figure>
  );
}
