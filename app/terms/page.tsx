"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, FileText, Scale, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import SectionHeader from "@/components/shared/SectionHeader";
import { useLanguage } from "@/hooks/useLanguage";

export default function TermsPage() {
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
        title={{ en: "Terms of Service", hi: "सेवा की शर्तें" }}
        subtitle={{ en: "General terms, calculation accuracy disclaimers, and licensing terms", hi: "सामान्य नियम, गणना की शुद्धता की शर्तें और लाइसेंस" }}
        category={{ en: "Legal Agreement", hi: "कानूनी अनुबंध" }}
        language={language}
        className="pt-2"
      />

      <div className="space-y-6 select-text">
        {/* Banner Card */}
        <Card className="rounded-3xl border-primary/20 bg-linear-to-r from-primary/5 via-transparent to-transparent shadow-2xs">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-3 rounded-2xl bg-primary/10 text-primary shrink-0">
              <Scale size={24} />
            </div>
            <div className="space-y-1">
              <h3 className="text-base font-extrabold text-foreground">
                {isHindi ? "ओपन सोर्स एवं लाइसेंस अनुबंध" : "Open Source MIT License Agreement"}
              </h3>
              <p className="text-xs text-muted-foreground font-semibold leading-relaxed">
                {isHindi
                  ? "यह सॉफ़्टवेयर MIT लाइसेंस के तहत 'जैसा है' के रूप में व्यक्तिगत और व्यावसायिक उपयोग के लिए प्रदान किया जाता है।"
                  : "This application is open-source software distributed under the permissive MIT License for personal and commercial usage."}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Detailed Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-2xs">
            <CardContent className="p-6 space-y-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-fit">
                <FileText size={18} />
              </div>
              <h4 className="text-sm font-extrabold text-foreground">
                {isHindi ? "1. स्वीकृति की शर्तें" : "1. Acceptance of Terms"}
              </h4>
              <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                {isHindi
                  ? "पंचांग वेब एप्लिकेशन का उपयोग करके, आप इन शर्तों का पालन करने के लिए सहमत होते हैं। यदि आप सहमत नहीं हैं, तो कृपया एप्लिकेशन का उपयोग बंद कर दें।"
                  : "By accessing or utilizing the Panchang web application, you acknowledge and agree to comply with these terms of service. If you do not agree, please discontinue application usage."}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-2xs">
            <CardContent className="p-6 space-y-3">
              <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-500 w-fit">
                <AlertCircle size={18} />
              </div>
              <h4 className="text-sm font-extrabold text-foreground">
                {isHindi ? "2. खगोलीय गणना अस्वीकरण" : "2. Astronomical Calculation Disclaimer"}
              </h4>
              <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                {isHindi
                  ? "पंचांगीय गणनाएँ मानक खगोलीय गणितीय सूत्रों पर आधारित हैं। क्षेत्रीय परंपराओं या स्थानीय पंचांगों में सूक्ष्म अंतर हो सकते हैं।"
                  : "All Panchang algorithms use standard astronomical planetary algorithms (Lahiri Ayanamsha). Slight variations may exist compared to specific localized regional panchangam calendars."}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-2xs">
            <CardContent className="p-6 space-y-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-fit">
                <CheckCircle2 size={18} />
              </div>
              <h4 className="text-sm font-extrabold text-foreground">
                {isHindi ? "3. बौद्धिक संपदा व उपयोग" : "3. Intellectual Property Rights"}
              </h4>
              <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                {isHindi
                  ? "यह रिपॉजिटरी और इसके स्रोत कोड को MIT लाइसेंस शर्तों के अधीन स्वतंत्र रूप से संशोधित, वितरित और पुनर्प्रयोग किया जा सकता है।"
                  : "The source code, components, and dataset schemas are open source. You are free to modify, distribute, or build derivative products subject to MIT License terms."}
              </p>
            </CardContent>
          </Card>

          <Card className="rounded-3xl border-border bg-white dark:bg-card/50 shadow-2xs">
            <CardContent className="p-6 space-y-3">
              <div className="p-2.5 rounded-xl bg-primary/10 text-primary w-fit">
                <Scale size={18} />
              </div>
              <h4 className="text-sm font-extrabold text-foreground">
                {isHindi ? "4. दायित्व की सीमा" : "4. Limitation of Liability"}
              </h4>
              <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                {isHindi
                  ? "डेवलपर्स या योगदानकर्ता किसी भी प्रत्यक्ष, अप्रत्यक्ष या आकस्मिक नुकसान के लिए उत्तरदायी नहीं होंगे।"
                  : "Under no circumstances shall the authors or copyright holders be liable for any claims, damages, or liabilities arising from the use of this software."}
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
