#!/usr/bin/env python3
"""
MADAR (مَدار) — iPhone 13 mini, iPad Air 11" & MacBook M2 Mobile Sync,
Live iOS/iPadOS Widgets API, Native Apple Calendar (.ics) Push Alerts,
and Scriptable Home/Lock Screen Widget Generators.
"""
from datetime import datetime, timedelta, timezone
import json
import socket
from pathlib import Path

RIYADH_TZ = timezone(timedelta(hours=3))

TERMS_2027 = [
    {"id": 1, "name_ar": "الترم 1: شتاء 2027", "start": "2027-01-03", "weeks": 12},
    {"id": 2, "name_ar": "الترم 2: صيف 2027", "start": "2027-04-18", "weeks": 12},
    {"id": 3, "name_ar": "الترم 3: خريف التخرج 2027", "start": "2027-08-29", "weeks": 12},
]

COURSES_META = {
    "SEC-301": {"ar": "أمن المعلومات والشبكات (SY0-701)", "prof": "د. طارق المنصور", "day": 0, "hm": (0, 15, 1, 45)},
    "GRC-302": {"ar": "الحوكمة والمخاطر (NIST CSF & 800-53)", "prof": "د. نورة العتيبي", "day": 0, "hm": (2, 0, 3, 30)},
    "GRC-303": {"ar": "الضوابط السعودية والأوروبية (NCA/PDPL)", "prof": "د. فهد الدوسري", "day": 1, "hm": (0, 15, 1, 45)},
    "NET-304": {"ar": "هندسة الشبكات والـ OT (ETH & Cisco)", "prof": "د. كريم الشريف", "day": 1, "hm": (2, 0, 3, 30)},
    "CRY-305": {"ar": "التشفير وهندسة الأمن (Cambridge SEv3)", "prof": "د. سلمى الحربي", "day": 2, "hm": (0, 15, 1, 45)},
    "SYS-306": {"ar": "أمن الأنظمة والتشغيل (MIT 6.858)", "prof": "د. عمر الزهراني", "day": 2, "hm": (2, 0, 3, 30)},
}

# Rich daily rotating 5-language bank for the Live iOS/iPadOS Daily Languages Widget
DAILY_POLYGLOT_BANK = [
    {
        "theme": "تحية الصباح والانطلاق",
        "de": ("Guten Morgen, packen wir es an!", "غوتِن مورغِن، باكن فير إس آن", "صباح الخير، لنبدأ العمل بحماس!"),
        "zh": ("早上好，今天加油！", "Zǎoshang hǎo, jīntiān jiāyóu!", "صباح الخير، بالتوفيق والهمة اليوم!"),
        "ru": ("Доброе утро, вперёд к цели!", "دوبروي أوترو، فبيريود ك تسيلي", "صباح الخير، إلى الأمام نحو الهدف!"),
        "fr": ("Bonjour, belle journée à vous !", "بونجور، بيل جورنيه آ فو", "صباح الخير، أتمنى لك يوماً جميلاً!"),
        "it": ("Buongiorno, iniziamo alla grande!", "بونجورنو، إنيتسيامو ألا غراندي", "صباح الخير، لنبدأ بقوة وإتقان!"),
        "tip": "في الألمانية والإيطالية تحية الصباح تفتح القلوب فوراً قبل أي طلب."
    },
    {
        "theme": "قهوة واستراحة الصالون",
        "de": ("Einen Kaffee ohne Zucker, bitte.", "آينِن كافيه أونه تسوكر بيته", "قهوة بدون سكر من فضلك."),
        "zh": ("请给我一杯美式咖啡。", "Qǐng gěi wǒ yī bēi Měishì kāfēi.", "من فضلك أعطني كوب قهوة أمريكانو."),
        "ru": ("Один чёрный кофе, пожалуйста.", "أدين تشورني كوفي باجالوستا", "قهوة سوداء واحدة من فضلك."),
        "fr": ("Un café allongé, s'il vous plaît.", "آن كافيه ألونجيه سيل فو بليه", "قهوة أمريكانو من فضلك."),
        "it": ("Un caffè ristretto al banco, grazie.", "أون كافيه ريستريتو آل بانكو غراتسيه", "إسبريسو مركّز على الطاولة، شكراً."),
        "tip": "في إيطاليا شرب القهوة واقفاً (al banco) أرخص وأكثر أصالة من الجلوس!"
    },
    {
        "theme": "الوقت والالتزام الصارم",
        "de": ("Pünktlichkeit ist eine Tugend.", "بونكتليخكايت إست آينه توغِند", "الالتزام بالموعد فضيلة عظيمة."),
        "zh": ("时间就是生命。", "Shíjiān jiùshì shēngmìng.", "الوقت هو الحياة نفسها."),
        "ru": ("Точность — вежливость королей.", "توتشنوست فيجليفوست كارولي", "الدقة في المواعيد من أدب الملوك."),
        "fr": ("Chaque minute compte vraiment.", "شاك مينوت كونت فريمو", "كل دقيقة تصنع فرقاً حقيقياً."),
        "it": ("Chi ha tempo non aspetti tempo.", "كي آ تيمبو نون أسبيتي تيمبو", "من يملك الوقت لا يؤجّل عمله."),
        "tip": "مثَل روسي وفرنسي مشهور: الدقة والانضباط يفتحان كل الأبواب."
    },
    {
        "theme": "المعرفة والإتقان المستمر",
        "de": ("Übung macht den Meister.", "أوبونغ ماخت دين مايستر", "الممارسة تصنع المحترف الخبير."),
        "zh": ("学海无涯，勤能补拙。", "Xué hǎi wú yá, qín néng bǔ zhuō.", "بحر العلم بلا ساحل، والاجتهاد يصنع الإتقان."),
        "ru": ("Век живи — век учись.", "فيك جيفي — فيك أوتشيس", "عِش قرناً وتعلّم طوال حياتك."),
        "fr": ("C'est en forgeant qu'on devient forgeron.", "سيه أون فورجو كون دوفيان فورجرون", "بالممارسة المستمرة يُصبح المرء أستاذاً."),
        "it": ("Sbagliando s'impara sempre.", "زبالياندو سيمبارا سيمبري", "من الأخطاء والتجربة نتعلّم دائماً."),
        "tip": "تذكّر فاصل الـ 60 دقيقة بين الفرنسية والإيطالية لحماية نقاء النطق."
    },
    {
        "theme": "عبارات الإنقاذ في المحادثة",
        "de": ("Könnten Sie das bitte wiederholen?", "كونتِن زي داس بيته فيدرهولن؟", "هل يمكنك تكرار ذلك من فضلك؟"),
        "zh": ("请再说一遍，慢一点。", "Qǐng zài shuō yībiàn, màn yīdiǎn.", "من فضلك أعدها مرة أخرى ببطء."),
        "ru": ("Повторите, пожалуйста, помедленнее.", "بافتاريتي باجالوستا بوميدلينييه", "أعدها من فضلك بشكل أبطأ."),
        "fr": ("Pouvez-vous répéter plus lentement ?", "بوفي فو ريبيتي بلو لونتومو؟", "هل يمكنك التكرار ببطء أكثر؟"),
        "it": ("Può ripetere più lentamente, per favore?", "بوو ريبيتيري بيو لينتامينتي بير فافوري؟", "هل يمكنك التكرار ببطء من فضلك؟"),
        "tip": "حفظ جملة طلب التكرار يمنعك من التجمّد في أي محادثة حقيقية!"
    },
    {
        "theme": "العمل والاجتماعات الدولية",
        "de": ("Lassen Sie uns die Sicherheit prüfen.", "لاسِن زي أونس دي زيشيرهايت بروفن", "دعنا نراجع جانب الأمان والموثوقية."),
        "zh": ("我们的系统非常安全可靠。", "Wǒmen de xìtǒng fēicháng ānquán kěkào.", "نظامنا آمن وموثوق للغاية."),
        "ru": ("Мы обеспечиваем защиту данных.", "مي أوبيسبيتشيفييم زاشيتو دانيخ", "نحن نضمن حماية البيانات واستمراريتها."),
        "fr": ("La gouvernance protège notre avenir.", "لا غوفيرنونس بروتيج نوتر أفنير", "الحوكمة الرشيدة تحمي مستقبلنا."),
        "it": ("La sicurezza energetica è fondamentale.", "لا سيكوريتسا إنيرجيتيكا إي فوندمنتالي", "أمن الطاقة ركيزة أساسية لا غنى عنها."),
        "tip": "ربط لغاتك بتخصصك في الطاقة والـ GRC يضاعف تميزك العالمي!"
    },
    {
        "theme": "السفر والتنقل الذكي",
        "de": ("Wo fährt der nächste Zug ab?", "فو فيرت دير نيخسته تسوغ آب؟", "من أين ينطلق القطار القادم؟"),
        "zh": ("去市中心怎么走？", "Qù shìzhōngxīn zěnme zǒu?", "كيف أصل إلى وسط المدينة؟"),
        "ru": ("Где находится ближайшая станция?", "غديه ناخوديتسا بليجايشايا ستانتسيا؟", "أين تقع أقرب محطة مترو؟"),
        "fr": ("Où se trouve la sortie principale ?", "أو سو تروف لا سورتي برانسيبال؟", "أين يقع المخرج الرئيسي؟"),
        "it": ("Quanto dista il centro a piedi?", "كوانتو ديستا إل تشينترو آ بييدي؟", "كم يبعد وسط المدينة مشياً على الأقدام؟"),
        "tip": "أداة الاستفهام «أين»: Wo (DE) • 哪儿 (ZH) • Где (RU) • Où (FR) • Dove (IT)."
    },
    {
        "theme": "التعبير عن الإعجاب والأناقة",
        "de": ("Das ist wirklich beeindruckend!", "داس إست فيركليش بيآيندروكند", "هذا مذهل ومثير للإعجاب حقاً!"),
        "zh": ("太棒了，我非常喜欢！", "Tài bàng le, wǒ fēicháng xǐhuan!", "رائع جداً، أعجبني للغاية!"),
        "ru": ("Это просто великолепно!", "إيتو بروستو فيليكوليبنو", "هذا رائع وفائق الجمال بكل بساطة!"),
        "fr": ("C'est absolument magnifique !", "سيه أبسولومو مانيفيك", "إنه في غاية الروعة والجمال!"),
        "it": ("Che meraviglia, davvero splendido!", "كيه ميرافيليا، دافيرو سبلينديدو", "يا للروعة، مدهش وجميل حقاً!"),
        "tip": "استخدام صفات قوية يرفع مستواك فوراً من A1 إلى B1!"
    },
    {
        "theme": "الصحة والهدوء الذهني",
        "de": ("Ein gesunder Geist in einem gesunden Körper.", "آين غيزوندر غايست إن آينم غيزوندن كوربر", "العقل السليم في الجسم السليم."),
        "zh": ("保持冷静，深呼吸。", "Bǎochí lěngjìng, shēn hūxī.", "حافظ على هدوئك وتنفّس بعمق."),
        "ru": ("Спокойствие — главная сила.", "سباكويستفييه — غلافنايا سيلا", "الهدوء والسكينة هما أعظم قوة."),
        "fr": ("Prenez le temps de respirer.", "برونيه لو تو دو ريسپيريه", "خذ وقتك لتتنفس وتستعيد صفاءك."),
        "it": ("La calma è la virtù dei forti.", "لا كالما إي لا فيرتو دي فورتي", "الهدوء هو فضيلة الأقوياء."),
        "tip": "قراءة جملة إيطالية هادئة تصفّي الذهن قبل الدخول في ساعات التركيز."
    },
    {
        "theme": "الطموح والمستقبل (2027)",
        "de": ("Die Zukunft gehört den Mutigen.", "دي تسوكونفت غيهورت دين موتيغن", "المستقبل ينتمي للشجعان المبادرين."),
        "zh": ("千里之行，始于足下。", "Qiānlǐ zhī xíng, shǐ yú zúxià.", "رحلة الألف ميل تبدأ بخطوة واحدة."),
        "ru": ("Дорогу осилит идущий.", "داروغو أوسيليت إيدوشي", "الطريق يُطوى لمن يواصل المسير."),
        "fr": ("L'avenir se construit aujourd'hui.", "لافنير سو كونستروي أوجوردوي", "المستقبل يُبنى بخطوات اليوم."),
        "it": ("Il meglio deve ancora venire!", "إل ميليو ديفي أنكورا فينيري", "الأجمل والأعظم قادم في الطريق!"),
        "tip": "جملة صينية خالدة من لاوتزه — مثالية لرحلة تخرجك 2027."
    }
]


def detect_lan_ip() -> str:
    """Detect the MacBook's active Wi-Fi LAN IP so iPhone/iPad connect over local Wi-Fi."""
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.settimeout(0.3)
        s.connect(("192.0.2.1", 80))
        ip = s.getsockname()[0]
        s.close()
        if ip and not ip.startswith("127."):
            return ip
    except Exception:
        pass
    try:
        host_ip = socket.gethostbyname(socket.gethostname())
        if host_ip and not host_ip.startswith("127."):
            return host_ip
    except Exception:
        pass
    return "127.0.0.1"


def get_network_info(port: int = 8000) -> dict:
    lan_ip = detect_lan_ip()
    hostname = socket.gethostname()
    local_bonjour = hostname if hostname.endswith(".local") else f"{hostname}.local"
    return {
        "ok": True,
        "brand": "MADAR | مَدار",
        "lanIp": lan_ip,
        "port": port,
        "lanUrl": f"http://{lan_ip}:{port}",
        "bonjourUrl": f"http://{local_bonjour}:{port}",
        "localhostUrl": f"http://localhost:{port}",
        "icsUrl": f"http://{lan_ip}:{port}/api/calendar/madar_2027.ics",
        "uniWidgetApi": f"http://{lan_ip}:{port}/api/widget/university",
        "langWidgetApi": f"http://{lan_ip}:{port}/api/widget/languages",
        "scriptableUniUrl": f"http://{lan_ip}:{port}/api/widget/scriptable_uni.js",
        "scriptableLangUrl": f"http://{lan_ip}:{port}/api/widget/scriptable_lang.js",
    }


def _fmt_ar_hm(h: int, m: int) -> str:
    ampm = "م" if h >= 12 else "ص"
    h12 = h % 12 or 12
    return f"{h12:02d}:{m:02d} {ampm}"


def _generate_2027_sessions(synced_state: dict):
    """Build exact 2027 lecture, review, midterm & final sessions in Asia/Riyadh timezone."""
    overrides = (synced_state or {}).get("overrides") or {}
    events = []
    for term in TERMS_2027:
        t_start = datetime.strptime(term["start"], "%Y-%m-%d").replace(tzinfo=RIYADH_TZ)
        for w in range(1, term["weeks"] + 1):
            wk_sunday = t_start + timedelta(days=(w - 1) * 7)
            for code, meta in COURSES_META.items():
                key = f"w{w}_{code}" if term["id"] == 1 else f"t{term['id']}_w{w}_{code}"
                h1, m1, h2, m2 = meta["hm"]
                ev_day = wk_sunday + timedelta(days=meta["day"])
                ov = overrides.get(key)
                if ov and isinstance(ov, dict):
                    if ov.get("hm") and len(ov["hm"]) == 4:
                        h1, m1, h2, m2 = [int(x) for x in ov["hm"]]
                    if ov.get("newDate"):
                        try:
                            ev_day = datetime.strptime(ov["newDate"], "%Y-%m-%d").replace(tzinfo=RIYADH_TZ)
                        except Exception:
                            pass
                st_dt = ev_day.replace(hour=h1, minute=m1, second=0, microsecond=0)
                en_dt = ev_day.replace(hour=h2, minute=m2, second=0, microsecond=0)
                kind = "class"
                title = f"🌑 محاضرة {code}: {meta['ar']}"
                if w == 6:
                    kind = "midterm"
                    title = f"🔥 ميدتيرم {code} (الترم {term['id']}): {meta['ar']}"
                elif w == 12:
                    kind = "final"
                    title = f"🏆 اختبار فاينل {code} (الترم {term['id']}): {meta['ar']}"
                events.append({
                    "id": key,
                    "term": term["id"],
                    "termName": term["name_ar"],
                    "week": w,
                    "code": code,
                    "kind": kind,
                    "title": title,
                    "courseAr": meta["ar"],
                    "professor": meta["prof"],
                    "start": st_dt,
                    "end": en_dt,
                    "timeLabel": f"{_fmt_ar_hm(h1, m1)} – {_fmt_ar_hm(h2, m2)}"
                })
    events.sort(key=lambda e: e["start"])
    return events


def build_university_widget_payload(synced_state: dict) -> dict:
    now = datetime.now(RIYADH_TZ)
    events = _generate_2027_sessions(synced_state)
    grad_dt = datetime(2027, 12, 31, 0, 0, tzinfo=RIYADH_TZ)
    launch_dt = datetime(2027, 1, 1, 0, 0, tzinfo=RIYADH_TZ)

    next_ev = next((e for e in events if e["end"] > now), events[-1])
    next_exam = next((e for e in events if e["kind"] in ("midterm", "final") and e["end"] > now), events[-1])
    upcoming_3 = [
        {
            "code": e["code"],
            "title": e["title"],
            "kind": e["kind"],
            "term": e["term"],
            "week": e["week"],
            "professor": e["professor"],
            "date": e["start"].strftime("%Y-%m-%d"),
            "timeLabel": e["timeLabel"],
            "isoStart": e["start"].isoformat()
        }
        for e in events if e["end"] > now
    ][:4]

    mins_until = max(0, int((next_ev["start"] - now).total_seconds() // 60))
    if mins_until >= 1440:
        cd_ar = f"بعد {mins_until // 1440} يوم و {(mins_until % 1440) // 60} ساعة"
    elif mins_until >= 60:
        cd_ar = f"بعد {mins_until // 60} ساعة و {mins_until % 60} دقيقة"
    else:
        cd_ar = f"تبدأ خلال {mins_until} دقيقة!"

    return {
        "ok": True,
        "brand": "مَدار | MADAR",
        "updatedAt": now.isoformat(),
        "dateAr": now.strftime("%Y-%m-%d"),
        "gradDaysLeft": max(0, (grad_dt - now).days),
        "launchDaysLeft": max(0, (launch_dt - now).days),
        "currentTerm": next_ev["term"],
        "currentWeek": next_ev["week"],
        "attendancePct": (synced_state or {}).get("attendancePct", 100),
        "gpa5": (synced_state or {}).get("gpa5", "—"),
        "nextSession": {
            "code": next_ev["code"],
            "title": next_ev["title"],
            "courseAr": next_ev["courseAr"],
            "professor": next_ev["professor"],
            "kind": next_ev["kind"],
            "term": next_ev["term"],
            "week": next_ev["week"],
            "date": next_ev["start"].strftime("%Y-%m-%d"),
            "timeLabel": next_ev["timeLabel"],
            "countdownAr": cd_ar,
            "minsUntil": mins_until
        },
        "nextExam": {
            "code": next_exam["code"],
            "title": next_exam["title"],
            "date": next_exam["start"].strftime("%Y-%m-%d"),
            "timeLabel": next_exam["timeLabel"],
            "daysLeft": max(0, (next_exam["start"] - now).days)
        },
        "upcoming": upcoming_3
    }


def build_languages_widget_payload(synced_state: dict) -> dict:
    now = datetime.now(RIYADH_TZ)
    day_ordinal = now.toordinal()
    pack = DAILY_POLYGLOT_BANK[day_ordinal % len(DAILY_POLYGLOT_BANK)]
    lang_order = [
        ("de", "🇩🇪 الألمانية"),
        ("zh", "🇨🇳 الصينية"),
        ("ru", "🇷🇺 الروسية"),
        ("fr", "🇫🇷 الفرنسية"),
        ("it", "🇮🇹 الإيطالية"),
    ]
    focus_idx = (now.day - 1) % len(lang_order)
    focus_code, focus_name = lang_order[focus_idx]
    items = []
    for code, label in lang_order:
        txt, pron, ar = pack[code]
        items.append({
            "lang": code,
            "label": label,
            "text": txt,
            "pron": pron,
            "ar": ar,
            "isFocus": code == focus_code
        })
    return {
        "ok": True,
        "brand": "مَدار للغات | MADAR",
        "date": now.strftime("%Y-%m-%d"),
        "updatedAt": now.isoformat(),
        "theme": pack["theme"],
        "tip": pack["tip"],
        "focusLang": focus_code,
        "focusLabel": focus_name,
        "streakDays": (synced_state or {}).get("streakDays", 1),
        "items": items
    }


def _ics_escape(s: str) -> str:
    return (s or "").replace("\\", "\\\\").replace(";", "\\;").replace(",", "\\,").replace("\n", "\\n")


def build_ics_calendar(synced_state: dict) -> bytes:
    """Generate a full 2027 RFC-5545 Apple Calendar (.ics) with native iPhone/iPad VALARM alerts."""
    events = _generate_2027_sessions(synced_state)
    lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//MADAR Platform//Energy Cyber University 2027//AR",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "X-WR-CALNAME:مَدار 🌑 محاضرات واختبارات 2027 (12:15 ص)",
        "X-WR-TIMEZONE:Asia/Riyadh",
        "BEGIN:VTIMEZONE",
        "TZID:Asia/Riyadh",
        "BEGIN:STANDARD",
        "DTSTART:19700101T000000",
        "TZOFFSETFROM:+0300",
        "TZOFFSETTO:+0300",
        "TZNAME:+03",
        "END:STANDARD",
        "END:VTIMEZONE",
    ]
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    for ev in events:
        dt_start = ev["start"].strftime("%Y%m%dT%H%M%S")
        dt_end = ev["end"].strftime("%Y%m%dT%H%M%S")
        uid = f"madar-2027-{ev['id']}@madar.local"
        desc = f"المادة: {ev['courseAr']}\\nالدكتور: {ev['professor']}\\n{ev['termName']} • الأسبوع {ev['week']}\\nالتحضير الصارم يفتح 15 دقيقة فقط — غياب تلقائي بعد 30 دقيقة!"
        lines.extend([
            "BEGIN:VEVENT",
            f"UID:{uid}",
            f"DTSTAMP:{stamp}",
            f"DTSTART;TZID=Asia/Riyadh:{dt_start}",
            f"DTEND;TZID=Asia/Riyadh:{dt_end}",
            f"SUMMARY:{_ics_escape(ev['title'])}",
            f"DESCRIPTION:{desc}",
            "LOCATION:منصة مَدار — عالم الكسوف الجامعي",
            "BEGIN:VALARM",
            "ACTION:DISPLAY",
            f"DESCRIPTION:⏰ باقي 30 دقيقة على {_ics_escape(ev['title'])}",
            "TRIGGER:-PT30M",
            "END:VALARM",
            "BEGIN:VALARM",
            "ACTION:DISPLAY",
            f"DESCRIPTION:🟢 التحضير الصارم يفتح خلال 10 دقائق لـ {ev['code']}!",
            "TRIGGER:-PT10M",
            "END:VALARM",
        ])
        if ev["kind"] in ("midterm", "final"):
            lines.extend([
                "BEGIN:VALARM",
                "ACTION:DISPLAY",
                f"DESCRIPTION:🔥 تذكير مهم: غداً {_ics_escape(ev['title'])} الساعة {ev['timeLabel']}!",
                "TRIGGER:-P1D",
                "END:VALARM",
            ])
        lines.append("END:VEVENT")
    lines.append("END:VCALENDAR")
    return ("\r\n".join(lines) + "\r\n").encode("utf-8")


def build_languages_ics_calendar() -> bytes:
    """Generate a full 2027 Apple Calendar (.ics) for the 5-Language Academy (03:45 AM – 04:55 AM, zero classes during 05:00-05:30 Fajr prayer)."""
    lang_courses = [
        ("GER-101", "🇩🇪 الألمانية (Goethe)", "فراو كلارا هوفمان", 0, (3, 45, 4, 18)),
        ("CHN-102", "🇨🇳 الصينية (HSK)", "د. لي وي", 0, (4, 22, 4, 55)),
        ("RUS-103", "🇷🇺 الروسية (TORFL)", "د. إيلينا فولكوفا", 1, (3, 45, 4, 18)),
        ("FRA-104", "🇫🇷 الفرنسية (DELF)", "د. جان لوك مورو", 1, (4, 22, 4, 55)),
        ("ITA-105", "🇮🇹 الإيطالية (CILS)", "د. صوفيا كونتيني", 2, (3, 45, 4, 18)),
    ]
    lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//MADAR Global Languages Academy — Faisal//2027//AR",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "X-WR-CALNAME:فيصل ☀️ أكاديمية اللغات 2027 (بعد الجامعة 03:45 ص)",
        "X-WR-TIMEZONE:Asia/Riyadh",
    ]
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    for term in TERMS_2027:
        t_start = datetime.strptime(term["start"], "%Y-%m-%d").replace(tzinfo=RIYADH_TZ)
        for w in range(1, term["weeks"] + 1):
            wk_sun = t_start + timedelta(days=(w - 1) * 7)
            for code, title, prof, day_off, (h1, m1, h2, m2) in lang_courses:
                day_dt = wk_sun + timedelta(days=day_off)
                st_dt = day_dt.replace(hour=h1, minute=m1, second=0, microsecond=0)
                en_dt = day_dt.replace(hour=h2, minute=m2, second=0, microsecond=0)
                tag = "🔥 ميدتيرم" if w == 6 else ("🏆 فاينل وشهادة" if w == 12 else "☀️ محاضرة")
                summary = f"{tag} {code}: {title}"
                lines.extend([
                    "BEGIN:VEVENT",
                    f"UID:madar-lang-2027-t{term['id']}-w{w}-{code}@madar.local",
                    f"DTSTAMP:{stamp}",
                    f"DTSTART;TZID=Asia/Riyadh:{st_dt.strftime('%Y%m%dT%H%M%S')}",
                    f"DTEND;TZID=Asia/Riyadh:{en_dt.strftime('%Y%m%dT%H%M%S')}",
                    f"SUMMARY:{_ics_escape(summary)}",
                    f"DESCRIPTION:الأستاذ: {_ics_escape(prof)}\\n{term['name_ar']} • الأسبوع {w}\\nصفر تعارض مع جامعة منتصف الليل!",
                    "LOCATION:أكاديمية مَدار الدولية للغات — عالم الشمس",
                    "BEGIN:VALARM",
                    "ACTION:DISPLAY",
                    f"DESCRIPTION:⏰ باقي 15 دقيقة على {_ics_escape(summary)}",
                    "TRIGGER:-PT15M",
                    "END:VALARM",
                ])
                if w in (6, 12):
                    lines.extend([
                        "BEGIN:VALARM",
                        "ACTION:DISPLAY",
                        f"DESCRIPTION:📝 غداً {_ics_escape(summary)}!",
                        "TRIGGER:-P1D",
                        "END:VALARM",
                    ])
                lines.append("END:VEVENT")
    lines.append("END:VCALENDAR")
    return ("\r\n".join(lines) + "\r\n").encode("utf-8")


def build_scriptable_uni_widget(base_url: str) -> str:
    """Real Apple iOS/iPadOS Scriptable Widget for University Lectures & Exams (with offline fallback)."""
    return f'''// ============================================================
// 🌑 ويدجت مَدار الجامعي (MADAR Eclipse Widget — iPhone & iPad)
// يعمل على الشاشة الرئيسية (Small/Medium/Large) وشاشة القفل!
// التثبيت: انسخ هذا الكود في تطبيق Scriptable المجاني على الآيفون/الآيباد
// ============================================================
const SERVER = "{base_url}";
const API_URL = SERVER + "/api/widget/university";
const fm = FileManager.local();
const cacheFile = fm.joinPath(fm.documentsDirectory(), "madar_uni_widget_cache.json");

async function loadData() {{
  try {{
    const req = new Request(API_URL);
    req.timeoutInterval = 5;
    const json = await req.loadJSON();
    if (json && json.ok) {{
      fm.writeString(cacheFile, JSON.stringify(json));
      return {{ data: json, live: true }};
    }}
  }} catch (e) {{}}
  if (fm.fileExists(cacheFile)) {{
    try {{ return {{ data: JSON.parse(fm.readString(cacheFile)), live: false }}; }} catch (e) {{}}
  }}
  return {{
    live: false,
    data: {{
      brand: "مَدار | MADAR",
      gradDaysLeft: 388,
      currentTerm: 1,
      currentWeek: 1,
      attendancePct: 100,
      nextSession: {{ code: "SEC-301", courseAr: "أمن المعلومات والشبكات", professor: "د. طارق المنصور", date: "2027-01-03", timeLabel: "12:15 ص – 01:45 ص", countdownAr: "انطلاق 1/1/2027" }},
      nextExam: {{ code: "SEC-301", title: "ميدتيرم SEC-301", date: "2027-02-07", daysLeft: 61 }},
      upcoming: []
    }}
  }};
}}

const res = await loadData();
const d = res.data;
const ns = d.nextSession || {{}};
const nx = d.nextExam || {{}};
const w = new ListWidget();
w.url = SERVER;

const bg = new LinearGradient();
bg.colors = [new Color("#060b18"), new Color("#0f172a"), new Color("#1e1b4b")];
bg.locations = [0, 0.55, 1];
w.backgroundGradient = bg;
w.setPadding(14, 15, 14, 15);

const top = w.addStack();
top.centerAlignContent();
const k = top.addText("🌑 مَدار الجامعي • T" + d.currentTerm + " W" + d.currentWeek);
k.font = Font.boldSystemFont(11);
k.textColor = new Color("#fde047");
top.addSpacer();
const dot = top.addText(res.live ? "● مباشر" : "● محفوظ");
dot.font = Font.mediumSystemFont(10);
dot.textColor = res.live ? new Color("#34d399") : new Color("#94a3b8");

w.addSpacer(6);
const title = w.addText(ns.code + " — " + (ns.courseAr || ""));
title.font = Font.boldSystemFont(14);
title.textColor = Color.white();
title.lineLimit = 2;

const timeTxt = w.addText("⏰ " + (ns.timeLabel || "12:15 ص") + " • " + (ns.date || ""));
timeTxt.font = Font.semiboldSystemFont(11);
timeTxt.textColor = new Color("#93c5fd");

const cd = w.addText("⚡ " + (ns.countdownAr || ""));
cd.font = Font.boldSystemFont(11);
cd.textColor = new Color("#fbbf24");

if (config.widgetFamily !== "small") {{
  w.addSpacer(8);
  const foot = w.addStack();
  const ex = foot.addText("📝 أقرب اختبار: " + (nx.code || "SEC-301") + " (" + (nx.date || "") + ")");
  ex.font = Font.mediumSystemFont(10.5);
  ex.textColor = new Color("#fca5a5");
  foot.addSpacer();
  const gr = foot.addText("🎓 التخرج: " + d.gradDaysLeft + " يوم");
  gr.font = Font.boldSystemFont(10.5);
  gr.textColor = new Color("#6ee7b7");
}}

if (config.runsInWidget) Script.setWidget(w);
else await w.presentMedium();
Script.complete();
'''


def build_scriptable_lang_widget(base_url: str) -> str:
    """Real Apple iOS/iPadOS Scriptable Daily Live 5-Language Widget (auto-updates daily + offline bank)."""
    offline_bank_json = json.dumps(DAILY_POLYGLOT_BANK, ensure_ascii=False)
    return f'''// ============================================================
// ☀️ ويدجت مَدار للغات المباشر اليومي (MADAR Daily 5-Languages Widget)
// يتحدث تلقائياً كل يوم بكلمات وجمل حية باللغات الخمس (DE/ZH/RU/FR/IT)!
// يعمل على iPhone 13 mini & iPad Air 11" حتى بدون اتصال بالماك!
// ============================================================
const SERVER = "{base_url}";
const API_URL = SERVER + "/api/widget/languages";
const OFFLINE_BANK = {offline_bank_json};

function offlineToday() {{
  const now = new Date();
  const dayNum = Math.floor(now.getTime() / 86400000);
  const p = OFFLINE_BANK[dayNum % OFFLINE_BANK.length];
  const codes = [["de","🇩🇪"],["zh","🇨🇳"],["ru","🇷🇺"],["fr","🇫🇷"],["it","🇮🇹"]];
  return {{
    date: now.toISOString().slice(0, 10),
    theme: p.theme,
    tip: p.tip,
    items: codes.map(([c, fl], idx) => ({{ lang: c, label: fl, text: p[c][0], pron: p[c][1], ar: p[c][2], isFocus: idx === (now.getDate() % 5) }}))
  }};
}}

async function loadLangs() {{
  try {{
    const req = new Request(API_URL);
    req.timeoutInterval = 5;
    const json = await req.loadJSON();
    if (json && json.ok && json.items) return {{ data: json, live: true }};
  }} catch (e) {{}}
  return {{ data: offlineToday(), live: false }};
}}

const res = await loadLangs();
const d = res.data;
const w = new ListWidget();
w.url = SERVER;

const bg = new LinearGradient();
bg.colors = [new Color("#0b2e24"), new Color("#0f4c3a"), new Color("#14213d")];
bg.locations = [0, 0.55, 1];
w.backgroundGradient = bg;
w.setPadding(13, 14, 13, 14);

const hdr = w.addStack();
hdr.centerAlignContent();
const hTxt = hdr.addText("☀️ مَدار للغات • " + (d.theme || "جرعة اليوم"));
hTxt.font = Font.boldSystemFont(11);
hTxt.textColor = new Color("#fde68a");
hdr.addSpacer();
const badge = hdr.addText(d.date || "");
badge.font = Font.mediumSystemFont(9.5);
badge.textColor = new Color("#a7f3d0");

w.addSpacer(6);
const showCount = config.widgetFamily === "small" ? 2 : (config.widgetFamily === "large" ? 5 : 3);
const list = (d.items || []).slice(0, showCount);
for (const it of list) {{
  const row = w.addStack();
  row.layoutVertically();
  const l1 = row.addText(it.label + "  " + it.text);
  l1.font = Font.boldSystemFont(12);
  l1.textColor = Color.white();
  l1.lineLimit = 1;
  const l2 = row.addText("   " + it.ar + "  •  " + it.pron);
  l2.font = Font.mediumSystemFont(9.5);
  l2.textColor = new Color("#d1fae5");
  l2.lineLimit = 1;
  w.addSpacer(4);
}}

if (config.widgetFamily === "large" && d.tip) {{
  w.addSpacer(4);
  const tip = w.addText("💡 " + d.tip);
  tip.font = Font.italicSystemFont(10);
  tip.textColor = new Color("#fde68a");
}}

if (config.runsInWidget) Script.setWidget(w);
else await w.presentMedium();
Script.complete();
'''
