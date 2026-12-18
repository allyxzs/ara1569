import { assess, demo as coreDemo } from "./core.ts";
export const TITLES={en:"ARA 1569 — Research Ethics Planner (demo, 2026-12-18)",
 pt:"ARA 1569 — Planejador de Ética em Pesquisa (demo, 2026-12-18)",
 es:"ARA 1569 — Planificador de Ética en Investigación (demo, 2026-12-18)"};
export function demo(){ return coreDemo(); }
export function runMain(input:unknown){ return assess(input); }
