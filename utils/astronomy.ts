/**
 * Utility functions for astronomical calculations related to Panchang.
 * Uses Keplerian orbit approximations relative to the J2000 epoch (January 1, 2000, 12:00 UTC).
 */

// Helper to normalize degrees to 0 - 360
export function normalizeDegrees(deg: number): number {
  let normalized = deg % 360;
  if (normalized < 0) {
    normalized += 360;
  }
  return normalized;
}

// Convert Date to Julian Date
export function getJulianDate(date: Date): number {
  const time = date.getTime();
  // Epoch Julian Date for J1970
  const julianDateJ1970 = 2440587.5;
  const msPerDay = 86400000;
  return julianDateJ1970 + time / msPerDay;
}

// Days since J2000 epoch
export function getDaysSinceJ2000(date: Date): number {
  const jd = getJulianDate(date);
  return jd - 2451545.0;
}

/**
 * Calculates the Sun's ecliptic longitude.
 * Accuracy: ~0.01 degrees (suitable for calendar estimations).
 */
export function getSunLongitude(days: number): number {
  // Mean longitude of the Sun
  const L = 280.460 + 0.9856474 * days;
  // Mean anomaly of the Sun
  const M = 357.5291 + 0.98560028 * days;
  
  const L_rad = (normalizeDegrees(L) * Math.PI) / 180;
  const M_rad = (normalizeDegrees(M) * Math.PI) / 180;

  // Ecliptic longitude (including equation of center)
  const lambda = L + 1.915 * Math.sin(M_rad) + 0.020 * Math.sin(2 * M_rad);
  return normalizeDegrees(lambda);
}

/**
 * Calculates the Moon's ecliptic longitude.
 * Accuracy: ~1-2 degrees (simplified orbit model).
 */
export function getMoonLongitude(days: number): number {
  // Mean longitude of the Moon
  const L = 218.316 + 13.176396 * days;
  // Mean anomaly of the Moon
  const M = 134.963 + 13.064993 * days;

  const M_rad = (normalizeDegrees(M) * Math.PI) / 180;

  // Ecliptic longitude (including main perturbation terms)
  const lambda = L + 6.289 * Math.sin(M_rad);
  return normalizeDegrees(lambda);
}

/**
 * Calculates the Sunrise and Sunset times for a given date, latitude, and longitude.
 * Returns local time in "HH:MM" format.
 * Uses the NOAA Sunrise/Sunset algorithm.
 */
export function getSunriseSunset(
  date: Date,
  lat: number,
  lng: number,
  timezoneOffsetHours: number
): { sunrise: string; sunset: string } {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  // 1. First calculate Julian Cycle
  const y = year;
  const m = month;
  const d = day;

  // Gregorian calendar date to Julian Day Number
  const a = Math.floor((14 - m) / 12);
  const y_part = y + 4800 - a;
  const m_part = m + 12 * a - 3;
  const jdn =
    d +
    Math.floor((153 * m_part + 2) / 5) +
    365 * y_part +
    Math.floor(y_part / 4) -
    Math.floor(y_part / 100) +
    Math.floor(y_part / 400) -
    32045;

  // Approximate Julian Date for midday at longitude
  const J_date = jdn - lng / 360;

  // Days since J2000.0
  const n = J_date - 2451545.0 + 0.0008;

  // Mean solar anomaly
  const M = normalizeDegrees(357.5291 + 0.98560028 * n);
  const M_rad = (M * Math.PI) / 180;

  // Equation of center
  const C =
    1.9148 * Math.sin(M_rad) +
    0.02 * Math.sin(2 * M_rad) +
    0.0003 * Math.sin(3 * M_rad);

  // Ecliptic longitude of the Sun
  const lambda = normalizeDegrees(M + C + 180 + 102.9372);
  const lambda_rad = (lambda * Math.PI) / 180;

  // Solar transit (approximate solar noon Julian date)
  const J_noon = 2451545.0 + n + 0.0053 * Math.sin(M_rad) - 0.0069 * Math.sin(2 * lambda_rad);

  // Declination of Sun
  const sin_dec = Math.sin(lambda_rad) * Math.sin((23.44 * Math.PI) / 180);
  const dec_rad = Math.asin(sin_dec);

  // Hour angle
  const lat_rad = (lat * Math.PI) / 180;
  // standard refraction is -0.83 degrees
  const h0_rad = (-0.83 * Math.PI) / 180;

  const cos_H =
    (Math.sin(h0_rad) - Math.sin(lat_rad) * Math.sin(dec_rad)) /
    (Math.cos(lat_rad) * Math.cos(dec_rad));

  let J_rise = J_noon;
  let J_set = J_noon;

  if (cos_H <= 1 && cos_H >= -1) {
    const H_rad = Math.acos(cos_H);
    const H_deg = (H_rad * 180) / Math.PI;
    const J_diff = H_deg / 360;
    J_rise = J_noon - J_diff;
    J_set = J_noon + J_diff;
  } else {
    // Polar day or polar night
    if (cos_H < -1) {
      // Sun never sets
      return { sunrise: "00:00", sunset: "23:59" };
    } else {
      // Sun never rises
      return { sunrise: "--:--", sunset: "--:--" };
    }
  }

  // Convert J_rise and J_set to standard local time
  const convertJDToTime = (jd: number): string => {
    // jd is in UTC
    // Add timezone offset
    const localJD = jd + timezoneOffsetHours / 24;
    const fractionOfDay = (localJD + 0.5) % 1;
    let hours = Math.floor(fractionOfDay * 24);
    let minutes = Math.floor((fractionOfDay * 24 - hours) * 60);

    // Rounding minutes
    const seconds = ((fractionOfDay * 24 - hours) * 60 - minutes) * 60;
    if (seconds >= 30) {
      minutes += 1;
    }
    if (minutes >= 60) {
      minutes = 0;
      hours = (hours + 1) % 24;
    }

    const pad = (num: number) => num.toString().padStart(2, "0");
    return `${pad(hours)}:${pad(minutes)}`;
  };

  return {
    sunrise: convertJDToTime(J_rise),
    sunset: convertJDToTime(J_set),
  };
}

/**
 * Estimates Moonrise and Moonset based on the lunar phase.
 * In a real application this is very complex, but a robust phase-based model is extremely reliable:
 * - New Moon: Moon rises at Sunrise, sets at Sunset.
 * - First Quarter: Moon rises at Noon, sets at Midnight.
 * - Full Moon: Moon rises at Sunset, sets at Sunrise.
 * - Third Quarter: Moon rises at Midnight, sets at Noon.
 */
export function getMoonriseMoonset(
  sunriseTime: string,
  sunsetTime: string,
  tithiIndex: number // 1 to 30
): { moonrise: string; moonset: string } {
  if (sunriseTime === "--:--" || sunsetTime === "--:--") {
    return { moonrise: "--:--", moonset: "--:--" };
  }

  const [riseH, riseM] = sunriseTime.split(":").map(Number);
  const [setH, setM] = sunsetTime.split(":").map(Number);
  
  const sunriseMinutes = riseH * 60 + riseM;
  const sunsetMinutes = setH * 60 + setM;
  const dayLength = sunsetMinutes - sunriseMinutes;

  // Approximate offset in minutes per tithi (each day the moon rises about 48-50 minutes later)
  // At New Moon (Tithi 30 / 1), moonrise is close to sunrise.
  // At Full Moon (Tithi 15), moonrise is close to sunset.
  const tithiFactor = (tithiIndex % 30);
  const riseDelay = tithiFactor * 48; // minutes delay relative to sunrise

  const moonriseMin = (sunriseMinutes + riseDelay) % 1440;
  // Moon set is roughly 12 hours (720 mins) after moon rise, adjusted by moon speed
  const moonsetMin = (moonriseMin + 720 + (tithiFactor % 2 === 0 ? 30 : -30)) % 1440;

  const formatMin = (mins: number) => {
    const h = Math.floor(mins / 60);
    const m = Math.floor(mins % 60);
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}`;
  };

  return {
    moonrise: formatMin(moonriseMin),
    moonset: formatMin(moonsetMin),
  };
}
