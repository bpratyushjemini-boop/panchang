import { Location, PanchangData, Festival } from "../../types/panchang";
import { calculatePanchang } from "../../utils/panchang";
import { getFestivalsForDate, getUpcomingFestivals, getAllFestivalsForYear } from "../../utils/festivals";

export class PanchangService {
  /**
   * Calculates structured Panchang parameters for a given date and location.
   */
  static getPanchang(date: Date, location: Location): PanchangData {
    return calculatePanchang(date, location);
  }

  /**
   * Retrieves active festivals/vrats for a specific date.
   */
  static getFestivals(date: Date, location: Location): Festival[] {
    return getFestivalsForDate(date, location);
  }

  /**
   * Scans upcoming festivals within the next N days.
   */
  static getUpcoming(startDate: Date, location: Location, count = 3): (Festival & { daysRemaining: number })[] {
    return getUpcomingFestivals(startDate, location, count);
  }

  /**
   * Compiles the entire year's festivals grouped by month.
   */
  static getYearlyCatalog(year: number, location: Location): Record<number, Festival[]> {
    return getAllFestivalsForYear(year, location);
  }
}
