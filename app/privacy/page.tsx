"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, Lock, HardDrive, EyeOff } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeader from "@/components/shared/SectionHeader";
import { useLanguage } from "@/hooks/useLanguage";

export default function PrivacyPage() {
  const { language } = useLanguage();
  const isHindi = language === "hi";

  return (
    <div className="space-y-6 md:space-y-8 pb-20 animate-fade-in select-none">
      {/* Back Action Header */}
      <div className="flex items-center justify-between gap-4">
        <Link
          href="/settings"
          className="inline-flex items-center gap-1.5 px-4 py-2 hover:bg-muted active:scale-95 text-xs font-bold text-muted-foreground hover:text-foreground rounded-full transition-all duration-300 border border-border"
        >
          <ArrowLeft size={14} />
          <span>{isHindi ? "सेटिंग्स पर वापस जाएं" : "Back to Settings"}</span>
        </Link>
      </div>

      {/* Section Header */}
      <SectionHeader
        title={{ en: "Privacy Policy", hi: "गोपनीयता नीति" }}
        subtitle={{ en: "Transparent details on how your data remains 100% private and local", hi: "आपका डेटा कैसे 100% निजी और स्थानीय रहता है, इसके विवरण" }}
        category={{ en: "Legal & Data Safety", hi: "कानूनी व सुरक्षा" }}
        language={language}
        className="pt-2"
      />

      <div className="space-y-6 select-text">
        {/* Highlight Card */}
        <Card className="rounded-3xl border-emerald-500/20 bg-linear-to-r from-emerald-500/5 via-transparent to-transparent shadow-2xs">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 shrink-0">
              <ShieldCheck size={24} />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-foreground">
                {isHindi ? "शून्य व्यक्तिगत डेटा संग्रहण नीति" : "Zero Personal Data Collection Policy"}
              </h3>
              <p className="text-xs text-muted-foreground font-semibold leading-relaxed">
                {isHindi
                  ? "पंचांग एप्लिकेशन आपकी किसी भी व्यक्तिगत जानकारी को किसी भी बाहरी सर्वर पर संग्रहीत या प्रसारित नहीं करता है।"
                  : "Panchang does not track, collect, or transmit any personally identifiable information to external servers."}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-2xs">
            <CardContent className="p-6 space-y-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-fit">
                <HardDrive size={18} />
              </div>
              <h4 className="text-sm font-extrabold text-foreground">
                {isHindi ? "1. लोकल स्टोरेज (LocalStorage) उपयोग" : "1. Local Device Storage"}
              </h4>
              <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                {isHindi
                  ? "आपकी चुनी हुई थीम, भाषा, पसंदीदा त्योहार, बुकमार्क किए गए दिन और सेटिंग्स पूरी तरह से आपके ब्राउज़र के LocalStorage में सहेजे जाते हैं। आप सेटिंग्स पेज से किसी भी समय इसे मिटा सकते हैं।"
                  : "Your selected appearance theme, language, favorite festivals, bookmarked days, and user settings are stored purely within your browser's LocalStorage. You can clear this data at any time from the Settings menu."}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-2xs">
            <CardContent className="p-6 space-y-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-fit">
                <Lock size={18} />
              </div>
              <h4 className="text-sm font-extrabold text-foreground">
                {isHindi ? "2. जीपीएस स्थान गोपनीयता" : "2. Geographic Location Privacy"}
              </h4>
              <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                {isHindi
                  ? "जब आप स्वचालित स्थान सक्षम करते हैं, तो आपका जीपीएस निर्देशांक केवल आपके डिवाइस पर सूर्योदय और सूर्यास्त के समय की गणना के लिए उपयोग किया जाता है।"
                  : "When you enable Auto-Location, your device coordinates are processed strictly in-browser to calculate local solar timings. Coordinates are never saved or sent to any remote server."}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-2xs">
            <CardContent className="p-6 space-y-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-fit">
                <EyeOff size={18} />
              </div>
              <h4 className="text-sm font-extrabold text-foreground">
                {isHindi ? "3. कोई तृतीय-पक्ष कुकीज़ नहीं" : "3. No Third-Party Tracking"}
              </h4>
              <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                {isHindi
                  ? "यह एप्लिकेशन किसी भी तृतीय-पक्ष विज्ञापनदाता, कुकीज़ या क्रॉस-साइट ट्रैकिंग स्क्रिप्ट का उपयोग नहीं करता है।"
                  : "This web application contains zero third-party advertising scripts, marketing cookies, or invasive cross-site tracking tools."}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-2xs">
            <CardContent className="p-6 space-y-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-fit">
                <ShieldCheck size={18} />
              </div>
              <h4 className="text-sm font-extrabold text-foreground">
                {isHindi ? "4. संपर्क व प्रश्न" : "4. Privacy Inquiries"}
              </h4>
              <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                {isHindi
                  ? "यदि आपकी गोपनीयता के संबंध में कोई प्रश्न हैं, तो कृपया हमसे support@panchang.dev पर संपर्क करें।"
                  : "If you have any questions regarding data safety or privacy compliance, please reach out to us at support@panchang.dev."}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
