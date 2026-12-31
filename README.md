# ShiftLog for iPhone and iPad

Plan a rotating schedule, track hours across midnight and estimate pay. Try the calculators in your browser. No account is required.

| Language | App | 30-day schedule | Hours worked |
| --- | --- | --- | --- |
| English | [ShiftLog](https://arvin-manager.github.io/shiftlog-support/) | [Rotating shift calculator](https://arvin-manager.github.io/shiftlog-support/rotating-shift-en.html) | [Overnight shift calculator](https://arvin-manager.github.io/shiftlog-support/night-shift-hours-en.html) |
| 繁體中文 | [排班記](https://arvin-manager.github.io/shiftlog-support/zh-tw.html) | [做二休二班表產生器](https://arvin-manager.github.io/shiftlog-support/rotating-shift-tw.html) | [跨日夜班工時計算器](https://arvin-manager.github.io/shiftlog-support/night-shift-hours-tw.html) |
| 日本語 | [シフト手帳](https://arvin-manager.github.io/shiftlog-support/ja.html) | [交代勤務のシフト表作成](https://arvin-manager.github.io/shiftlog-support/rotating-shift-ja.html) | [夜勤の勤務時間計算](https://arvin-manager.github.io/shiftlog-support/night-shift-hours-ja.html) |
| 한국어 | [근무수첩](https://arvin-manager.github.io/shiftlog-support/ko.html) | [교대근무표 만들기](https://arvin-manager.github.io/shiftlog-support/rotating-shift-ko.html) | [야간 근무시간 계산기](https://arvin-manager.github.io/shiftlog-support/night-shift-hours-ko.html) |
| Deutsch | [Schichtbuch](https://arvin-manager.github.io/shiftlog-support/de.html) | [Schichtplan berechnen](https://arvin-manager.github.io/shiftlog-support/rotating-shift-de.html) | [Nachtschicht berechnen](https://arvin-manager.github.io/shiftlog-support/night-shift-hours-de.html) |

## 四班二輪與 4勤2休

- [四班二輪年度班表](https://arvin-manager.github.io/shiftlog-support/annual-shifts-tw.html) — 用一個已知的白班或夜班對齊週期，查每個月有幾次週六、週日連休。[下載 2027 年班表範例](https://arvin-manager.github.io/shiftlog-support/annual-shifts-tw-2027.csv)
- [4勤2休の年間カレンダー](https://arvin-manager.github.io/shiftlog-support/annual-shifts-ja.html) — 月ごとの出勤日数と年間休日を計算できます。[2027年の勤務表サンプル](https://arvin-manager.github.io/shiftlog-support/annual-shifts-ja-2027.csv)
- [做二休二，從第二個白班開始排](https://arvin-manager.github.io/shiftlog-support/rotating-shift-tw.html#date=2027-01-01&day=2&cycle=22) · [對照全年班表](https://arvin-manager.github.io/shiftlog-support/annual-shifts-tw.html#year=2027&month=1&date=2027-01-01&cycle=DDRRNNRR&day=2)
- [4勤2休で月末が夜勤4日目の場合](https://arvin-manager.github.io/shiftlog-support/rotating-shift-ja.html#date=2027-01-31&day=4&cycle=42) · [翌月の勤務例](https://arvin-manager.github.io/shiftlog-support/annual-shifts-ja.html#year=2027&month=2&date=2027-01-31&cycle=DDDDRRNNNNRR&day=10)

[Worked examples · 排班說明 · 使い方](https://github.com/arvin-manager/shiftlog-support/wiki) · [Support](https://arvin-manager.github.io/shiftlog-support/support.html) · [Privacy](https://arvin-manager.github.io/shiftlog-support/privacy.html) · [Report a problem](https://github.com/arvin-manager/shiftlog-support/issues)

## Website maintenance

GitHub Pages serves the main branch from the root of the support repository. All product pages and worked examples are static HTML.

- Five product pages use English at the root and Traditional Chinese, Japanese, Korean and German at zh-tw.html, ja.html, ko.html and de.html.
- Each language has a rotating-shift calculator (2 on / 2 off, 4 on / 2 off, 4 on / 4 off) and an overnight-hours calculator. The schedule link stores only the date, cycle day and pattern in the fragment. Older links without a pattern still use 2 on / 2 off.
- sitemap.xml and its plain-text mirror sitemap.txt list all 17 canonical pages. The annual calendar is available in Traditional Chinese and Japanese only. Keep alternate links reciprocal within each language group. The homepage still handles old language queries and support and privacy pages still use the lang parameter.
- Store links and Smart App Banners keep the shiftlog_web campaign. The calculators run locally without analytics scripts, cookies or server-side storage.
