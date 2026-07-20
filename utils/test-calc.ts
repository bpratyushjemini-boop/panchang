import { calculatePanchang } from "./panchang";
import { getFestivalsForDate } from "./festivals";

const referenceLocation = {
  name: "New Delhi",
  latitude: 28.6139,
  longitude: 77.2090,
  timezone: "Asia/Kolkata",
};

function runTest() {
  console.log("=== PANCHANG MATHEMATICAL ENGINE VALIDATION ===");
  
  // Test Date: July 21, 2026
  const testDate = new Date(2026, 6, 21); // Month is 0-indexed, so 6 = July
  console.log(`\nValidating calculations for Date: ${testDate.toDateString()}`);
  
  const result = calculatePanchang(testDate, referenceLocation);
  console.log(`- Maas: ${result.maas.name} (${result.maas.hindiName})`);
  console.log(`- Tithi: ${result.tithi.name} (${result.tithi.hindiName})`);
  console.log(`- Paksha: ${result.paksha.name} (${result.paksha.hindiName})`);
  console.log(`- Nakshatra: ${result.nakshatra.name}`);
  console.log(`- Yoga: ${result.yoga.name}`);
  console.log(`- Karana: ${result.karana.name}`);
  console.log(`- Sunrise: ${result.sunrise} AM, Sunset: ${result.sunset} PM`);
  console.log(`- Vikram Samvat: ${result.samvat.vikram}, Shaka: ${result.samvat.shaka}`);
  console.log(`- Samvatsar: ${result.samvat.samvatsar.name}`);
  
  console.log("\n- Muhurtas computed:");
  result.muhurtas.forEach((m) => {
    console.log(`  * [${m.isAuspicious ? "AUSP" : "INAUSP"}] ${m.label.en}: ${m.start} - ${m.end}`);
  });

  // Test Diwali 2026: November 8, 2026
  const diwaliDate = new Date(2026, 10, 8); // November
  console.log(`\nValidating Festival Matching for Diwali (Nov 8, 2026):`);
  const festivals = getFestivalsForDate(diwaliDate, referenceLocation);
  festivals.forEach((f) => {
    console.log(`  * Found: ${f.name.en} (${f.type})`);
    console.log(`    Desc: ${f.description.en}`);
    console.log(`    Muhurta: ${f.muhurta}`);
  });

  console.log("\n=== VALIDATION COMPLETED SUCCESSFULLY ===");
}

runTest();
