import React, { useId } from "react";

/**
 * Liquid Glass Home UI - Apple SF Symbols 6 / iOS 26 Unified Geometric Icon Library
 * ---------------------------------------------------------------------------------
 * 64 redrawn smart home icons aligned to a single geometric benchmark:
 * - viewBox: 0 0 24 24 (optical safe area 20x20, diameter ~17.8px centered at 12,12)
 * - Master stroke-width: 1.75, secondary detail: 1.45-1.55
 * - stroke-linecap: round, stroke-linejoin: round
 * - Preserves physical micro-motion hooks and exact transform-origin coordinates:
 *   .sun-rays (12,12), .flame-outer/.flame-inner (12,20), .washer-drum (12,14.2),
 *   .dw-spray-track (7.6px loop), .heat-wave-track, .claw-trolley/.claw-arm-l/.claw-arm-r (12,10.2).
 */

const SF_CANONICAL_PATHS = {
  /* ------------------------------------------------------------------------
   * 1. Space Navigation (5)
   * ------------------------------------------------------------------------ */
  home:
    `<path d="M3.2 10.6L12 3.3l8.8 7.3"/>` +
    `<path d="M5.4 9.2v9.5a2.0 2.0 0 0 0 2.0 2.0h9.2a2.0 2.0 0 0 0 2.0-2.0V9.2"/>` +
    `<path d="M9.6 20.7v-5.3a1.2 1.2 0 0 1 1.2-1.2h2.4a1.2 1.2 0 0 1 1.2 1.2v5.3"/>`,

  sofa:
    `<path d="M4.4 10.8V8.4A2.6 2.6 0 0 1 7.0 5.8h10.0a2.6 2.6 0 0 1 2.6 2.6v2.4"/>` +
    `<path d="M2.8 11.4a1.6 1.6 0 0 1 1.6-1.6h0.8a1.6 1.6 0 0 1 1.6 1.6v2.4h10.4v-2.4a1.6 1.6 0 0 1 1.6-1.6h0.8a1.6 1.6 0 0 1 1.6 1.6v4.4a2.2 2.2 0 0 1-2.2 2.2H5.0a2.2 2.2 0 0 1-2.2-2.2v-4.4Z"/>` +
    `<path d="M5.4 18.0v1.8"/>` +
    `<path d="M18.6 18.0v1.8"/>`,

  bed:
    `<path d="M4.2 11.2V7.4a2.4 2.4 0 0 1 2.4-2.4h10.8a2.4 2.4 0 0 1 2.4 2.4v3.8"/>` +
    `<path d="M6.5 11.2V9.6a1.5 1.5 0 0 1 1.5-1.5h1.7a1.5 1.5 0 0 1 1.5 1.5v1.6" stroke-width="1.6"/>` +
    `<path d="M12.8 11.2V9.6a1.5 1.5 0 0 1 1.5-1.5h1.7a1.5 1.5 0 0 1 1.5 1.5v1.6" stroke-width="1.6"/>` +
    `<rect x="2.6" y="11.2" width="18.8" height="5.4" rx="2.0"/>` +
    `<path d="M4.6 16.6v2.5"/>` +
    `<path d="M19.4 16.6v2.5"/>`,

  kitchen:
    `<path d="M12 3.2C8.7 7.4 6.3 10.5 6.3 14.0a5.7 5.7 0 0 0 11.4 0C17.7 10.5 15.3 7.4 12 3.2Z"/>` +
    `<path d="M9.4 14.3a2.6 2.6 0 0 0 2.6 2.6" stroke-width="1.45" opacity="0.82"/>`,

  balcony:
    `<path d="M3.6 19.6h16.8"/>` +
    `<path d="M5.6 19.6V5.6a2.0 2.0 0 0 1 2.0-2.0h8.8a2.0 2.0 0 0 1 2.0 2.0v14.0"/>` +
    `<path d="M12 3.6v16.0" stroke-width="1.55"/>` +
    `<path d="M5.6 13.4h12.8" stroke-width="1.55"/>` +
    `<path d="M8.8 13.4v6.2" stroke-width="1.35" opacity="0.65"/>` +
    `<path d="M15.2 13.4v6.2" stroke-width="1.35" opacity="0.65"/>` +
    `<circle cx="14.9" cy="10.4" r="0.85" fill="currentColor" stroke="none"/>`,

  /* ------------------------------------------------------------------------
   * 2. Core Smart Home Appliances, Lighting & Climate (20)
   * ------------------------------------------------------------------------ */
  /** 6-branch radial snowflake optical benchmark */
  snowflake:
    `<path d="M12 12V3.1M9.75 4.85L12 6.85L14.25 4.85"/>` +
    `<g transform="rotate(60 12 12)"><path d="M12 12V3.1M9.75 4.85L12 6.85L14.25 4.85"/></g>` +
    `<g transform="rotate(120 12 12)"><path d="M12 12V3.1M9.75 4.85L12 6.85L14.25 4.85"/></g>` +
    `<g transform="rotate(180 12 12)"><path d="M12 12V3.1M9.75 4.85L12 6.85L14.25 4.85"/></g>` +
    `<g transform="rotate(240 12 12)"><path d="M12 12V3.1M9.75 4.85L12 6.85L14.25 4.85"/></g>` +
    `<g transform="rotate(300 12 12)"><path d="M12 12V3.1M9.75 4.85L12 6.85L14.25 4.85"/></g>`,

  /** 8-fold radial sun (.sun-rays rotates around 12,12) */
  sun:
    `<circle cx="12" cy="12" r="3.75"/>` +
    `<g class="sun-rays">` +
    `<path d="M12 3.1V5.25"/>` +
    `<g transform="rotate(45 12 12)"><path d="M12 3.1V5.25"/></g>` +
    `<g transform="rotate(90 12 12)"><path d="M12 3.1V5.25"/></g>` +
    `<g transform="rotate(135 12 12)"><path d="M12 3.1V5.25"/></g>` +
    `<g transform="rotate(180 12 12)"><path d="M12 3.1V5.25"/></g>` +
    `<g transform="rotate(225 12 12)"><path d="M12 3.1V5.25"/></g>` +
    `<g transform="rotate(270 12 12)"><path d="M12 3.1V5.25"/></g>` +
    `<g transform="rotate(315 12 12)"><path d="M12 3.1V5.25"/></g>` +
    `</g>`,

  /** 4-fold aerodynamic swept fan blades centered at (12,12) */
  fan:
    `<circle cx="12" cy="12" r="2.05"/>` +
    `<path d="M12 9.95C11.35 6.4 13.7 3.4 16.25 4.35C18.35 5.15 17.75 9.05 13.95 11.15"/>` +
    `<g transform="rotate(90 12 12)"><path d="M12 9.95C11.35 6.4 13.7 3.4 16.25 4.35C18.35 5.15 17.75 9.05 13.95 11.15"/></g>` +
    `<g transform="rotate(180 12 12)"><path d="M12 9.95C11.35 6.4 13.7 3.4 16.25 4.35C18.35 5.15 17.75 9.05 13.95 11.15"/></g>` +
    `<g transform="rotate(270 12 12)"><path d="M12 9.95C11.35 6.4 13.7 3.4 16.25 4.35C18.35 5.15 17.75 9.05 13.95 11.15"/></g>`,

  purifier:
    `<rect x="6.2" y="3.0" width="11.6" height="18.0" rx="3.0"/>` +
    `<path d="M9.4 6.8h5.2" stroke-width="1.5"/>` +
    `<path d="M9.4 9.5h5.2" stroke-width="1.5"/>` +
    `<circle cx="12" cy="15.0" r="2.25"/>` +
    `<circle cx="12" cy="15.0" r="0.65" fill="currentColor" stroke="none" opacity="0.72"/>`,

  /** LIDAR robot vacuum silhouette with (12,12) radial symmetry */
  robot:
    `<circle cx="12" cy="12" r="8.6"/>` +
    `<path d="M8.0 6.3a6.2 6.2 0 0 1 8.0 0" stroke-width="1.5"/>` +
    `<circle cx="12" cy="12" r="2.6"/>` +
    `<circle cx="12" cy="17.2" r="0.85" fill="currentColor" stroke="none" opacity="0.78"/>`,

  fridge:
    `<rect x="6.2" y="2.9" width="11.6" height="18.2" rx="2.6"/>` +
    `<path d="M6.2 10.2h11.6"/>` +
    `<path d="M9.1 5.6v2.1" stroke-width="1.6"/>` +
    `<path d="M9.1 12.8v3.6" stroke-width="1.6"/>`,

  /** Dual-layer teardrop flame anchored at (12,20) for .flame-flicker */
  flame:
    `<path class="flame-outer" d="M12 3.1C14.7 6.3 18.2 9.2 18.2 13.9a6.2 6.2 0 1 1-12.4 0c0-2.5 1.1-4.8 2.65-6.65.18 1.65 1.05 2.75 2.15 2.75.45-2.5.65-4.75 1.4-6.9Z"/>` +
    `<path class="flame-inner" d="M12 11.4c1.35 1.55 2.6 2.9 2.6 4.8a2.6 2.6 0 0 1-5.2 0c0-1.9 1.25-3.25 2.6-4.8Z" fill="currentColor" fill-opacity="0.34" stroke="none"/>`,

  /** Front-load washer with drum centered at (12,14.2) for .washer-running */
  washer:
    `<rect x="4.4" y="3.0" width="15.2" height="18.0" rx="2.6"/>` +
    `<path d="M4.4 7.6h15.2"/>` +
    `<circle cx="7.4" cy="5.3" r="0.78" fill="currentColor" stroke="none"/>` +
    `<circle cx="10.0" cy="5.3" r="0.78" fill="currentColor" stroke="none"/>` +
    `<path d="M14.2 5.3h2.4" stroke-width="1.5"/>` +
    `<circle cx="12" cy="14.2" r="4.3"/>` +
    `<g class="washer-drum">` +
    `<path d="M9.6 13.85c.8-.9 1.6-.9 2.4 0s1.6.9 2.4 0" stroke-width="1.5"/>` +
    `<path d="M10.25 16.05a2.55 2.55 0 0 0 3.5 0" stroke-width="1.4" opacity="0.76"/>` +
    `</g>`,

  /** Dishwasher with clipped seamless 7.6px .dw-spray-track loop */
  dishwasher:
    `<defs><clipPath id="dwClip___UID__"><rect x="6.1" y="9.2" width="11.8" height="9.6" rx="1.2"/></clipPath></defs>` +
    `<rect x="4.4" y="3.4" width="15.2" height="17.2" rx="2.6"/>` +
    `<path d="M4.4 7.8h15.2"/>` +
    `<circle cx="7.5" cy="5.6" r="0.78" fill="currentColor" stroke="none"/>` +
    `<circle cx="10.1" cy="5.6" r="0.78" fill="currentColor" stroke="none"/>` +
    `<path d="M14.2 5.6h2.4" stroke-width="1.5"/>` +
    `<g clip-path="url(#dwClip___UID__)">` +
    `<g class="dw-spray-track" stroke-width="1.55">` +
    `<path d="M8.2 12.0h7.6"/>` +
    `<path d="M9.4 15.8h5.2"/>` +
    `<path d="M8.2 19.6h7.6"/>` +
    `<path d="M9.4 23.4h5.2"/>` +
    `</g>` +
    `</g>`,

  hood:
    `<path d="M9.1 3.2h5.8v4.6l5.2 5.05a1.2 1.2 0 0 1 .35.85v1.6a1.1 1.1 0 0 1-1.1 1.1H4.65a1.1 1.1 0 0 1-1.1-1.1v-1.6a1.2 1.2 0 0 1 .35-.85L9.1 7.8V3.2Z"/>` +
    `<path d="M6.8 14.0h10.4" stroke-width="1.35" opacity="0.52"/>` +
    `<path d="M8.2 19.6v-1.3" stroke-width="1.6"/>` +
    `<path d="M12 20.2v-1.7" stroke-width="1.6"/>` +
    `<path d="M15.8 19.6v-1.3" stroke-width="1.6"/>`,

  /** Ceiling thermal bath heater with clipped .heat-wave-track */
  bathHeater:
    `<defs><clipPath id="bhClip___UID__"><rect x="4.8" y="6.6" width="14.4" height="10.8" rx="1.6"/></clipPath></defs>` +
    `<rect x="3.4" y="4.8" width="17.2" height="14.4" rx="3.2"/>` +
    `<g clip-path="url(#bhClip___UID__)">` +
    `<g class="heat-wave-track" stroke-width="1.6">` +
    `<path d="M7.8 16.0c-1.3-1.2 1.3-2.3 0-3.5s1.3-2.3 0-3.5"/>` +
    `<path d="M12.0 16.0c-1.3-1.2 1.3-2.3 0-3.5s1.3-2.3 0-3.5"/>` +
    `<path d="M16.2 16.0c-1.3-1.2 1.3-2.3 0-3.5s1.3-2.3 0-3.5"/>` +
    `</g>` +
    `</g>`,

  /** Mechanical claw gantry with articulated .claw-trolley and arms pivoting at (12,10.2) */
  claw:
    `<defs><clipPath id="clClip___UID__"><rect x="5.0" y="5.0" width="14.0" height="10.8" rx="1.0"/></clipPath></defs>` +
    `<rect x="3.8" y="3.4" width="16.4" height="17.2" rx="2.8"/>` +
    `<path d="M3.8 16.2h16.4"/>` +
    `<path d="M5.6 6.6h12.8" stroke-width="1.35" opacity="0.50"/>` +
    `<circle cx="9.2" cy="18.4" r="0.95" fill="currentColor" stroke="none" opacity="0.78"/>` +
    `<circle cx="14.8" cy="18.4" r="0.95" fill="currentColor" stroke="none" opacity="0.78"/>` +
    `<g clip-path="url(#clClip___UID__)">` +
    `<g class="claw-trolley" stroke-width="1.65">` +
    `<path d="M12 6.6v3.6"/>` +
    `<circle cx="12" cy="10.2" r="0.9" fill="currentColor" stroke="none"/>` +
    `<path class="claw-arm-l" d="M12 10.2L9.35 12.5L10.5 14.1"/>` +
    `<path class="claw-arm-r" d="M12 10.2L14.65 12.5L13.5 14.1"/>` +
    `</g>` +
    `</g>`,

  curtain:
    `<path d="M3.0 4.4h18.0"/>` +
    `<rect x="4.2" y="6.6" width="15.6" height="12.8" rx="1.8" opacity="0.26" stroke-width="1.4"/>` +
    `<rect x="13.2" y="5.5" width="6.6" height="14.2" rx="1.3" fill="currentColor" fill-opacity="0.20" stroke-width="1.65"/>` +
    `<path d="M16.5 6.8v11.6" stroke-width="1.35" opacity="0.56"/>`,

  hanger:
    `<path d="M12 7.8v-0.7a2.15 2.15 0 1 0-2.15-2.15"/>` +
    `<path d="M12 7.8L19.6 13.5a1.55 1.55 0 0 1-.94 2.8H5.34a1.55 1.55 0 0 1-.94-2.8L12 7.8Z"/>` +
    `<path d="M7.6 19.2h8.8" stroke-width="1.45" opacity="0.58"/>`,

  speaker:
    `<rect x="6.2" y="3.0" width="11.6" height="18.0" rx="3.6"/>` +
    `<circle cx="12" cy="14.2" r="2.9"/>` +
    `<circle cx="12" cy="14.2" r="0.85" fill="currentColor" stroke="none"/>` +
    `<circle cx="12" cy="7.4" r="1.25" stroke-width="1.55"/>`,

  lock:
    `<rect x="5.0" y="10.6" width="14.0" height="9.8" rx="2.8"/>` +
    `<path d="M8.2 10.6V7.4a3.8 3.8 0 0 1 7.6 0v3.2"/>` +
    `<circle cx="12" cy="14.8" r="1.15" fill="currentColor" stroke="none"/>` +
    `<path d="M12 15.5v1.6" stroke-width="1.5"/>`,

  bulb:
    `<path d="M9.0 14.9c-.32-1.15-1.05-2.0-1.92-2.85a5.85 5.85 0 1 1 9.84 0c-.87.85-1.6 1.7-1.92 2.85"/>` +
    `<path d="M9.0 15.0h6.0"/>` +
    `<path d="M9.5 17.7h5.0" stroke-width="1.6"/>` +
    `<path d="M10.4 20.3h3.2" stroke-width="1.6"/>`,

  droplet:
    `<path d="M12 3.2C8.7 7.4 6.4 10.5 6.4 14.0a5.6 5.6 0 0 0 11.2 0C17.6 10.5 15.3 7.4 12 3.2Z"/>`,

  wind:
    `<path d="M3.2 8.2h10.8a2.3 2.3 0 1 0-2.3-2.3"/>` +
    `<path d="M3.2 12.2h15.2a2.4 2.4 0 1 1-2.4 2.4"/>` +
    `<path d="M3.2 16.2h7.8a2.0 2.0 0 1 1-2.0 2.0"/>`,

  smartBed:
    `<path d="M4.4 10.6V7.1a2.3 2.3 0 0 1 2.3-2.3h10.6a2.3 2.3 0 0 1 2.3 2.3v3.5"/>` +
    `<path d="M6.7 10.6V9.2a1.45 1.45 0 0 1 1.45-1.45h1.6a1.45 1.45 0 0 1 1.45 1.45v1.4" stroke-width="1.55"/>` +
    `<path d="M12.8 10.6V9.2a1.45 1.45 0 0 1 1.45-1.45h1.6a1.45 1.45 0 0 1 1.45 1.45v1.4" stroke-width="1.55"/>` +
    `<rect x="2.6" y="10.6" width="18.8" height="4.8" rx="1.9"/>` +
    `<path d="M5.4 18.5c2.2-0.9 4.4-0.9 6.6 0s4.4 0.9 6.6 0" stroke-width="1.55" opacity="0.82"/>`,

  /* ------------------------------------------------------------------------
   * 3. Controls, Airflow Semantics, Modes & System Utilities (39)
   * ------------------------------------------------------------------------ */
  gear:
    `<circle cx="12" cy="12" r="2.85"/>` +
    `<path d="M9.74 5.71Q10.37 5.45 10.54 4.66L10.70 3.91Q10.88 3.12 11.64 3.12L12.36 3.12Q13.12 3.12 13.30 3.91L13.46 4.66Q13.63 5.45 14.26 5.71L14.85 5.95Q15.48 6.21 16.16 5.78L16.80 5.37Q17.49 4.93 18.02 5.47L18.53 5.98Q19.07 6.51 18.63 7.20L18.22 7.84Q17.79 8.52 18.05 9.15L18.29 9.74Q18.55 10.37 19.34 10.54L20.09 10.70Q20.88 10.88 20.88 11.64L20.88 12.36Q20.88 13.12 20.09 13.30L19.34 13.46Q18.55 13.63 18.29 14.26L18.05 14.85Q17.79 15.48 18.22 16.16L18.63 16.80Q19.07 17.49 18.53 18.02L18.02 18.53Q17.49 19.07 16.80 18.63L16.16 18.22Q15.48 17.79 14.85 18.05L14.26 18.29Q13.63 18.55 13.46 19.34L13.30 20.09Q13.12 20.88 12.36 20.88L11.64 20.88Q10.88 20.88 10.70 20.09L10.54 19.34Q10.37 18.55 9.74 18.29L9.15 18.05Q8.52 17.79 7.84 18.22L7.20 18.63Q6.51 19.07 5.98 18.53L5.47 18.02Q4.93 17.49 5.37 16.80L5.78 16.16Q6.21 15.48 5.95 14.85L5.71 14.26Q5.45 13.63 4.66 13.46L3.91 13.30Q3.12 13.12 3.12 12.36L3.12 11.64Q3.12 10.88 3.91 10.70L4.66 10.54Q5.45 10.37 5.71 9.74L5.95 9.15Q6.21 8.52 5.78 7.84L5.37 7.20Q4.93 6.51 5.47 5.98L5.98 5.47Q6.51 4.93 7.20 5.37L7.84 5.78Q8.52 6.21 9.15 5.95Z"/>`,

  back: `<path d="M14.6 5.5L8.1 12l6.5 6.5"/>`,
  chevron: `<path d="M9.4 5.5L15.9 12l-6.5 6.5"/>`,
  chevronDown: `<path d="M5.5 9.2L12 15.7l6.5-6.5"/>`,
  close: `<path d="M6.2 6.2L17.8 17.8"/><path d="M17.8 6.2L6.2 17.8"/>`,

  power:
    `<path d="M12 3.4v7.2"/>` +
    `<path d="M7.0 6.7a7.4 7.4 0 1 0 10.0 0"/>`,

  play:
    `<path d="M7.6 5.75a1.25 1.25 0 0 1 1.9-1.08l9.8 6.25a1.25 1.25 0 0 1 0 2.16l-9.8 6.25a1.25 1.25 0 0 1-1.9-1.08V5.75Z" fill="currentColor" stroke="none"/>`,

  pause:
    `<rect x="6.4" y="5.2" width="3.9" height="13.6" rx="1.45" fill="currentColor" stroke="none"/>` +
    `<rect x="13.7" y="5.2" width="3.9" height="13.6" rx="1.45" fill="currentColor" stroke="none"/>`,

  stop:
    `<rect x="5.8" y="5.8" width="12.4" height="12.4" rx="2.8" fill="currentColor" stroke="none"/>`,

  minus: `<path d="M5.2 12h13.6"/>`,
  plus: `<path d="M12 5.2v13.6"/><path d="M5.2 12h13.6"/>`,
  arrowUp: `<path d="M12 18.5V5.5"/><path d="M6.8 10.7L12 5.5l5.2 5.2"/>`,
  arrowDown: `<path d="M12 5.5v13.0"/><path d="M6.8 13.3L12 18.5l5.2-5.2"/>`,
  check: `<path d="M5.2 12.6l4.4 4.4L18.8 7.4"/>`,

  checkCircle:
    `<circle cx="12" cy="12" r="8.6"/>` +
    `<path d="M8.4 12.3l2.4 2.4 4.9-5.0"/>`,

  sliders:
    `<path d="M4.0 7.5h9.5"/>` +
    `<path d="M17.5 7.5h2.5"/>` +
    `<circle cx="15.5" cy="7.5" r="2.0"/>` +
    `<path d="M4.0 16.5h2.5"/>` +
    `<path d="M10.5 16.5h9.5"/>` +
    `<circle cx="8.5" cy="16.5" r="2.0"/>`,

  log:
    `<rect x="5.0" y="3.2" width="14.0" height="17.6" rx="2.6"/>` +
    `<path d="M8.6 8.2h6.8" stroke-width="1.55"/>` +
    `<path d="M8.6 12.0h6.8" stroke-width="1.55"/>` +
    `<path d="M8.6 15.8h4.2" stroke-width="1.55"/>`,

  trash:
    `<path d="M4.2 6.6h15.6"/>` +
    `<path d="M9.2 6.6V4.9a1.4 1.4 0 0 1 1.4-1.4h2.8a1.4 1.4 0 0 1 1.4 1.4v1.7"/>` +
    `<path d="M6.2 6.6l.85 11.9a2.0 2.0 0 0 0 2.0 1.85h5.9a2.0 2.0 0 0 0 2.0-1.85l.85-11.9"/>` +
    `<path d="M10.0 10.6v5.8" stroke-width="1.5"/>` +
    `<path d="M14.0 10.6v5.8" stroke-width="1.5"/>`,

  moon:
    `<path d="M19.8 14.9A7.8 7.8 0 0 1 9.1 4.2a8.3 8.3 0 1 0 10.7 10.7Z"/>`,

  doorOut:
    `<path d="M10.2 20.2H6.4a2.2 2.2 0 0 1-2.2-2.2V6.0a2.2 2.2 0 0 1 2.2-2.2h3.8"/>` +
    `<path d="M15.6 8.2L19.8 12l-4.2 3.8"/>` +
    `<path d="M10.0 12h9.8"/>`,

  personOut:
    `<circle cx="9.0" cy="6.6" r="2.5"/>` +
    `<path d="M4.2 18.8v-1.8a3.8 3.8 0 0 1 3.8-3.8h2.0a3.8 3.8 0 0 1 3.8 3.8v1.8"/>` +
    `<path d="M16.2 9.4l3.6 3.1-3.6 3.1"/>` +
    `<path d="M14.0 12.5h5.8"/>`,

  shield:
    `<path d="M12 3.1l7.4 2.8v5.4c0 4.8-3.1 8.2-7.4 9.6-4.3-1.4-7.4-4.8-7.4-9.6V5.9L12 3.1Z"/>` +
    `<path d="M9.0 12.1l2.1 2.1 4.1-4.3"/>`,

  bellOff:
    `<path d="M9.5 18.6a2.5 2.5 0 0 0 5.0 0"/>` +
    `<path d="M8.9 6.3a4.6 4.6 0 0 1 7.7 3.4v2.6"/>` +
    `<path d="M7.4 9.7v3.4L5.8 15.6h9.6"/>` +
    `<path d="M4.2 4.2L19.8 19.8"/>`,

  alert:
    `<path d="M10.65 4.45a1.56 1.56 0 0 1 2.7 0l7.1 12.3a1.56 1.56 0 0 1-1.35 2.35H4.9a1.56 1.56 0 0 1-1.35-2.35l7.1-12.3Z"/>` +
    `<path d="M12 9.4v4.1"/>` +
    `<circle cx="12" cy="16.2" r="0.95" fill="currentColor" stroke="none"/>`,

  autoMode:
    `<circle cx="12" cy="12" r="8.6"/>` +
    `<path d="M9.1 15.6L12 8.2l2.9 7.4" stroke-width="1.6"/>` +
    `<path d="M10.1 13.3h3.8" stroke-width="1.5"/>`,

  /** Side-view curved airflow sector with vertical swing arc trajectory */
  swingV:
    `<path d="M19.4 10.2C16.5 9.6 13.8 8.3 11.4 6.2"/>` +
    `<path d="M19.4 13.8C16.5 14.4 13.8 15.7 11.4 17.8"/>` +
    `<path d="M7.2 5.4A11.8 11.8 0 0 0 7.2 18.6"/>` +
    `<path d="M5.6 7.0L7.2 5.2L8.3 7.2" stroke-width="1.55"/>` +
    `<path d="M5.6 17.0L7.2 18.8L8.3 16.8" stroke-width="1.55"/>`,

  /** Top-down curved airflow sector with horizontal swing arc trajectory */
  swingH:
    `<path d="M10.2 4.6C9.6 7.5 8.3 10.2 6.2 12.6"/>` +
    `<path d="M13.8 4.6C14.4 7.5 15.7 10.2 17.8 12.6"/>` +
    `<path d="M5.4 16.8A11.8 11.8 0 0 0 18.6 16.8"/>` +
    `<path d="M7.0 18.4L5.2 16.8L7.2 15.7" stroke-width="1.55"/>` +
    `<path d="M17.0 18.4L18.8 16.8L16.8 15.7" stroke-width="1.55"/>`,

  /** Louver corner guide with diagonal direction arrow and fine dashed sweep arc */
  windDir:
    `<path d="M5.6 5.2h12.0a1.2 1.2 0 0 1 1.2 1.2v12.0"/>` +
    `<path d="M6.0 6.6A12.2 12.2 0 0 0 17.4 18.0" stroke-width="1.4" stroke-dasharray="1.8 2.5" opacity="0.72"/>` +
    `<path d="M9.6 14.4L15.6 8.4"/>` +
    `<path d="M11.4 8.4h4.2v4.2"/>`,

  /** Minimalist person silhouette with airflow waves deflected overhead */
  indirectWind:
    `<circle cx="9.6" cy="11.6" r="2.55"/>` +
    `<path d="M5.0 19.4a4.7 4.7 0 0 1 9.2 0"/>` +
    `<path d="M11.4 5.5c1.3-1.1 2.7-.9 3.6.3s2.3 1.4 3.8.2" stroke-width="1.6"/>` +
    `<path d="M13.7 8.8c1.1-.8 2.2-.7 3.0.3s1.9 1.1 3.1.1" stroke-width="1.5" opacity="0.86"/>`,

  /** Soft breeze dissolving through micro-perforations into gentle windless mist */
  breezeless:
    `<path d="M3.4 8.2c1.7-.9 3.3.9 5.0 0s2.5-.5 3.1 0" stroke-width="1.6"/>` +
    `<path d="M3.4 12.0c1.7-.9 3.3.9 5.0 0s2.5-.5 3.1 0" stroke-width="1.6"/>` +
    `<path d="M3.4 15.8c1.7-.9 3.3.9 5.0 0s2.5-.5 3.1 0" stroke-width="1.6"/>` +
    `<circle cx="14.5" cy="8.2" r="0.95" fill="currentColor" stroke="none"/>` +
    `<circle cx="14.5" cy="12.0" r="0.95" fill="currentColor" stroke="none"/>` +
    `<circle cx="14.5" cy="15.8" r="0.95" fill="currentColor" stroke="none"/>` +
    `<circle cx="17.5" cy="10.1" r="0.9" fill="currentColor" stroke="none" opacity="0.74"/>` +
    `<circle cx="17.5" cy="13.9" r="0.9" fill="currentColor" stroke="none" opacity="0.74"/>` +
    `<circle cx="20.2" cy="12.0" r="0.85" fill="currentColor" stroke="none" opacity="0.48"/>`,

  /** Gentle breeze paired with natural leaf silhouette */
  naturalWind:
    `<path d="M3.4 9.5h7.0a2.0 2.0 0 1 0-2.0-2.0" stroke-width="1.65"/>` +
    `<path d="M3.4 13.8h5.6" stroke-width="1.65"/>` +
    `<path d="M20.2 7.0c-4.3 0-7.7 2.4-8.1 7.9 4.3.4 7.9-1.8 8.1-7.9Z"/>` +
    `<path d="M11.3 16.5c1.6-1.9 3.6-3.7 5.8-5.1" stroke-width="1.45"/>`,

  /** PTC electric heating coil loops pierced by horizontal crossbar */
  auxHeat:
    `<path d="M3.8 12.0h16.4"/>` +
    `<path d="M6.8 17.6V7.8a1.7 1.7 0 0 1 3.4 0v8.4a1.8 1.8 0 0 0 3.6 0V7.8a1.7 1.7 0 0 1 3.4 0v9.8"/>`,

  eye:
    `<path d="M2.8 12C4.6 8.3 8.0 6.2 12 6.2s7.4 2.1 9.2 5.8c-1.8 3.7-5.2 5.8-9.2 5.8S4.6 15.7 2.8 12Z"/>` +
    `<circle cx="12" cy="12" r="2.65"/>`,

  volumeOff:
    `<path d="M10.9 5.7L6.8 9.0H4.3a1.2 1.2 0 0 0-1.2 1.2v3.6a1.2 1.2 0 0 0 1.2 1.2h2.5l4.1 3.3a.85.85 0 0 0 1.38-.66V6.36a.85.85 0 0 0-1.38-.66Z"/>` +
    `<path d="M16.0 9.6l4.6 4.8"/>` +
    `<path d="M20.6 9.6l-4.6 4.8"/>`,

  volume:
    `<path d="M10.9 5.7L6.8 9.0H4.3a1.2 1.2 0 0 0-1.2 1.2v3.6a1.2 1.2 0 0 0 1.2 1.2h2.5l4.1 3.3a.85.85 0 0 0 1.38-.66V6.36a.85.85 0 0 0-1.38-.66Z"/>` +
    `<path d="M15.4 8.9a4.4 4.4 0 0 1 0 6.2"/>` +
    `<path d="M18.1 6.3a8.1 8.1 0 0 1 0 11.4"/>`,

  sparkles:
    `<path d="M10.8 3.2c.55 3.65 1.55 4.65 5.2 5.2-3.65.55-4.65 1.55-5.2 5.2-.55-3.65-1.55-4.65-5.2-5.2 3.65-.55 4.65-1.55 5.2-5.2Z"/>` +
    `<path d="M17.8 14.0c.32 1.75.85 2.28 2.6 2.6-1.75.32-2.28.85-2.6 2.6-.32-1.75-.85-2.28-2.6-2.6 1.75-.32 2.28-.85 2.6-2.6Z" stroke-width="1.5"/>`,

  screen:
    `<rect x="3.4" y="4.6" width="17.2" height="11.6" rx="2.4"/>` +
    `<path d="M12 16.2v3.2"/>` +
    `<path d="M8.2 19.4h7.6"/>`,

  refresh:
    `<path d="M19.8 12a7.8 7.8 0 1 1-2.28-5.52L19.8 8.6"/>` +
    `<path d="M19.8 4.0v4.6h-4.6"/>`,

  /** Concentric circular Wi-Fi arcs centered at (12, 18.0) */
  wifi:
    `<path d="M3.57 8.64A12.6 12.6 0 0 1 20.43 8.64"/>` +
    `<path d="M6.18 11.53A8.7 8.7 0 0 1 17.82 11.53"/>` +
    `<path d="M8.79 14.43A4.8 4.8 0 0 1 15.21 14.43"/>` +
    `<circle cx="12" cy="18.0" r="1.2" fill="currentColor" stroke="none"/>`,
} as const;

export type CanonicalIconName = keyof typeof SF_CANONICAL_PATHS;

export const ICON_ALIASES = {
  drop: "kitchen",
  airer: "hanger",
  settings: "gear",
  chevronRight: "chevron",
  auto: "autoMode",
  sound: "volume",
  leave: "personOut",
  heatCoil: "auxHeat",
} as const satisfies Record<string, CanonicalIconName>;

export type IconAliasName = keyof typeof ICON_ALIASES;
export type IconName = CanonicalIconName | IconAliasName;

export const ICON_PATHS: Record<CanonicalIconName, string> = SF_CANONICAL_PATHS;
export const CANONICAL_ICON_NAMES = Object.keys(SF_CANONICAL_PATHS) as CanonicalIconName[];
export const ICON_NAMES = [
  ...CANONICAL_ICON_NAMES,
  ...(Object.keys(ICON_ALIASES) as IconAliasName[]),
] as const;

export function resolveIconName(name: string): CanonicalIconName {
  if (name in SF_CANONICAL_PATHS) return name as CanonicalIconName;
  if (name in ICON_ALIASES) return ICON_ALIASES[name as IconAliasName];
  return "bulb";
}

export interface IconProps {
  name: IconName | (string & {});
  size?: number;
  className?: string;
}

/**
 * Zero-dependency React <Icon name="..." /> component.
 * Renders all 64 SF Symbols 6 style smart home icons with uniform 1.75 optical weight.
 */
export const Icon: React.FC<IconProps> = React.memo(({ name, size, className = "" }) => {
  const uid = useId().replace(/:/g, "");
  const resolved = resolveIconName(name);
  const raw = SF_CANONICAL_PATHS[resolved];
  const inner = raw.includes("__UID__") ? raw.replaceAll("__UID__", uid) : raw;
  const html = `<g stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" fill="none">${inner}</g>`;
  return (
    <svg
      className={`svg-icon ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
});

Icon.displayName = "Icon";
