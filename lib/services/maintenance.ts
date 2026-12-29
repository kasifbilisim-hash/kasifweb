import { addMonthsUTC } from "../dates";

export const MAINTENANCE_MONTHS = 12;

/** Standart bakım anlaşması dönemi. */
export function maintenanceTerm(startsAt: Date) {
  return { startsAt, endsAt: addMonthsUTC(startsAt, MAINTENANCE_MONTHS) };
}
