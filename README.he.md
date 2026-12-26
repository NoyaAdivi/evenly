<div dir="rtl">

<p align="center">
  <a href="https://evenly-app.up.railway.app"><img src="docs/readme/banner-he.svg" width="100%" alt="Evenly: מחלקים כל חשבון, יוצאים שווים"></a>
</p>

<p align="center"><a href="README.md"><img src="docs/readme/lang-en.svg" height="44" alt="Read in English"></a></p>

<p align="center" id="sk-design"><b>🎨 <a href="public/theme.css">עיצוב משלו</a>:</b> חלוקה הוגנת: אלמוג, תכלת וזהב, חשבון שמפיל שלושה מטבעות, אחד לכל חבר, ותגית "₪40 לכל אחד".<br>התפריט נמצא באמצע הסרגל העליון ולא זז, ולידו כפתורים פשוטים לשפה ולמצב כהה. גם כפתור הנגישות שאפשר להזיז צבוע באותם פסטלים רכים של האתר.</p>

<p align="center">
  <a href="https://evenly-app.up.railway.app"><img src="https://img.shields.io/badge/%D7%9C%D7%93%D7%9E%D7%95_%D7%94%D7%97%D7%99-FFD5C9?style=for-the-badge&logo=googlechrome&logoColor=A8483A" alt="לדמו החי"></a>
  <a href="https://github.com/NoyaAdivi/evenly/actions"><img src="https://img.shields.io/badge/%D7%9C%D7%A4%D7%99%D7%99%D7%A4%D7%9C%D7%99%D7%99%D7%9F-D9F3E7?style=for-the-badge&logo=githubactions&logoColor=1F7350" alt="לפייפליין"></a>
  <a href="https://evenly-app.up.railway.app/health"><img src="https://img.shields.io/badge/%D7%91%D7%93%D7%99%D7%A7%D7%AA_%D7%AA%D7%A7%D7%99%D7%A0%D7%95%D7%AA-DAD5FF?style=for-the-badge&logo=statuspage&logoColor=5548C8" alt="בדיקת תקינות"></a>
</p>

<p align="center">
  <a href="https://github.com/NoyaAdivi/evenly/actions/workflows/ci.yml"><img src="https://github.com/NoyaAdivi/evenly/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="https://github.com/NoyaAdivi/evenly/actions/workflows/deploy.yml"><img src="https://github.com/NoyaAdivi/evenly/actions/workflows/deploy.yml/badge.svg" alt="פריסה"></a>
  <a href="LICENSE"><img src="https://img.shields.io/github/license/NoyaAdivi/evenly?color=FFE6DE&labelColor=2D6CC0" alt="רישיון"></a>
  <a href="https://github.com/NoyaAdivi/evenly/commits/main"><img src="https://img.shields.io/github/last-commit/NoyaAdivi/evenly?color=FFE6DE&labelColor=2D6CC0" alt="עדכון אחרון"></a>
</p>

<h3 align="center">מחלקים כל חשבון. יוצאים שווים.</h3>

<p align="center">
  Evenly מחלק כל חשבון בין חברים, <b>מדויק עד האגורה האחרונה</b>: סורקים קבלה ממסעדה, מחלקים לפי מנה או רק את השתייה,<br>שולחים קישור שבו כל אחד מסמן את שלו, מחלקים לילות במלון או טיול שלם.<br>
  מאחורי הקלעים, כל push נבדק, נארז ב־Docker ועולה לענן לבד.
</p>

<!-- new -->
<p align="center"><a href="https://evenly-app.up.railway.app"><b>✨ חדש:</b></a> 🎡 גלגל הוגן שזוכר מי כבר שילם · 🎨 צבעים רכים יותר · ✨ אנימציה שמתחלקת בלחיצה</p>

<table align="center">
  <tr>
    <td align="center" width="25%"><a href="Dockerfile"><b>🐳 Docker</b></a><br><sub>רב־שלבי, בלי root</sub></td>
    <td align="center" width="25%"><a href="https://github.com/NoyaAdivi/evenly/actions/workflows/ci.yml"><b>✅ 2 × Node</b></a><br><sub>בדיקות על 20 ו־22</sub></td>
    <td align="center" width="25%"><a href="https://github.com/NoyaAdivi/evenly/pkgs/container/evenly"><b>📦 GHCR</b></a><br><sub>אימג׳ לכל קומיט</sub></td>
    <td align="center" width="25%"><a href="https://evenly-app.up.railway.app"><b>☁️ פריסה אוטומטית</b></a><br><sub>ל־Railway אחרי ה־CI</sub></td>
  </tr>
</table>

<p align="center">
  <a href="https://evenly-app.up.railway.app"><img src="docs/social/evenly-github-he.png" width="100%" alt="Evenly: מחלקים כל חשבון, יוצאים שווים"></a>
</p>

<p align="center">
  <a href="https://evenly-app.up.railway.app"><img src="docs/social/screenshot-he.png" width="100%" alt="דף הבית של Evenly באתר החי"></a>
</p>

<a name="what"></a>
<p align="center"><a href="#pipeline"><img src="docs/readme/what-he.svg" width="100%" alt="מה זה Evenly"></a></p>

<table dir="rtl">
  <tr valign="top">
    <td valign="top" width="33%" dir="rtl">
      <p><b>🐳 ארוז ב־Docker</b></p>
      <ul>
        <li><a href="Dockerfile"><b>בנייה רב־שלבית</b></a> על Alpine, אימג׳ קטן</li>
        <li><b>רץ בלי הרשאות root</b></li>
        <li><b>HEALTHCHECK מובנה</b> על <code>/health</code></li>
        <li><a href="docker-compose.yml"><b>docker compose up</b></a> וזה רץ</li>
      </ul>
    </td>
    <td valign="top" width="33%" dir="rtl">
      <p><b>✅ נבדק בכל push</b></p>
      <ul>
        <li><a href="test"><b>בדיקות יחידה ו־API</b></a> עם ה־test runner המובנה של Node</li>
        <li><b>מטריצה</b> על Node 20 ו־22, עם כיסוי קוד</li>
        <li><b>בדיקת עשן</b> מול הקונטיינר האמיתי כשהוא רץ</li>
        <li>בדיקה שנכשלת <b>עוצרת את הפריסה</b></li>
      </ul>
    </td>
    <td valign="top" width="33%" dir="rtl">
      <p><b>☁️ עולה לענן לבד</b></p>
      <ul>
        <li><a href="https://github.com/NoyaAdivi/evenly/pkgs/container/evenly"><b>האימג׳ עולה ל־GHCR</b></a> עם התגיות <code>latest</code> וה־SHA</li>
        <li><b>פריסה ל־Railway</b> רק אחרי שה־CI עובר</li>
        <li><b>מוודא שהגרסה עלתה:</b> מחכה ש־<code>/health</code> יציג את הקומיט החדש</li>
        <li><a href="https://evenly-app.up.railway.app"><b>ממשק ווב בפסטל</b></a> לניסיון בדפדפן</li>
      </ul>
    </td>
  </tr>
  <tr valign="top">
    <td valign="top" width="33%">
      <p><b>🛡️ API מוגן</b></p>
      <ul>
        <li><a href="src/app.js"><b>הגבלת בקשות</b></a>: עד 300 בקשות POST בדקה לכל משתמש, ואז <code>429</code> עם <code>Retry-After</code></li>
        <li><b>כותרות אבטחה</b> בכל תשובה (nosniff, frame ו־referrer)</li>
        <li><a href="test/api.test.js"><b>נבדק בטסטים</b></a> כמו כל השאר</li>
      </ul>
    </td>
    <td valign="top" width="33%">
      <p><b>⚡ מהיר ואפשר להתקין</b></p>
      <ul>
        <li><b>שמירה חכמה בדפדפן</b>: הקבצים נשמרים לשעה, הדף תמיד עדכני</li>
        <li><a href="public/sw.js"><b>Service worker</b></a> שנפתח גם בלי אינטרנט ומתעדכן לבד</li>
        <li><b>אפשר להתקין</b> בטלפון כמו אפליקציה</li>
      </ul>
    </td>
    <td valign="top" width="33%">
      <p><b>💜 נוח לשימוש</b></p>
      <ul>
        <li><a href="public/app.js"><b>ביטול מחיקה</b></a> לכל אדם, מנה או הוצאה שנמחקו</li>
        <li><b>₪ $ € £</b> מופיע בכל שדה של סכום</li>
        <li><b>מותאם לנייד</b>, עברית כברירת מחדל ואנגלית בלחיצה, בהיר וכהה</li>
        <li><a href="public/fx.js"><b>✨ תנועה כיפית</b></a>: האזורים צפים פנימה בגלילה, הכרטיסים נוטים וזוהרים מתחת לעכבר, הכפתורים מגיבים בגל רך והראשיים מתפוצצים בנצנצים פסטליים . בנוסף <a href="public/fun.js">fun.js</a> גורם לסכום להבריק כשהוא משתנה, לכפתורים הראשיים להיות מגנטיים ולאזור הפתיחה לזוז בעדינות בגלילה (הכל נכבה כשמבקשים פחות תנועה)</li>
      </ul>
    </td>
  </tr>
</table>

<a name="pipeline"></a>
<p align="center"><a href="#tech-stack"><img src="docs/readme/pipeline-he.svg" width="100%" alt="הפייפליין"></a></p>

</div>

```mermaid
flowchart LR
  A([💻 git push]) --> B{🧪 בדיקות<br/>Node 20 + 22}
  B -->|עברו| C([🐳 בניית Docker<br/>+ בדיקת עשן])
  B -->|נכשלו| X([❌ עוצרים, שום דבר לא עולה])
  C -->|רק main| D([📦 העלאת האימג׳ ל־GHCR])
  D --> E([☁️ פריסה ל־Railway])
  E --> F([❤️ /health מציג<br/>את הקומיט החדש])
  style A fill:#FFE6DE,stroke:#E36E57,color:#2C2668
  style B fill:#E6F0FF,stroke:#2D6CC0,color:#2C2668
  style C fill:#FFF1C7,stroke:#1F7350,color:#1F4D38
  style X fill:#FBD5E0,stroke:#A03A5C,color:#5C1F33
  style D fill:#DAD5FF,stroke:#24579C,color:#2C2668
  style E fill:#FFF1C9,stroke:#B98A1E,color:#5C4410
  style F fill:#FFF1C7,stroke:#1F7350,color:#1F4D38
```

<div dir="rtl">

<p align="center"><sub>הוורקפלואים: <a href=".github/workflows/ci.yml">ci.yml</a> · <a href=".github/workflows/deploy.yml">deploy.yml</a></sub></p>

<a name="tech-stack"></a>
<p align="center"><a href="#api"><img src="docs/readme/stack-he.svg" width="100%" alt="טכנולוגיות"></a></p>

<p align="center"><b>אפליקציה</b><br>
<a href="https://nodejs.org"><img src="https://img.shields.io/badge/Node.js_22-DAD5FF?style=for-the-badge&logo=nodedotjs&logoColor=5548C8" alt="Node.js 22"></a>
<a href="https://expressjs.com"><img src="https://img.shields.io/badge/Express-DAD5FF?style=for-the-badge&logo=express&logoColor=5548C8" alt="Express"></a>
</p>

<p align="center"><b>קונטיינר</b><br>
<a href="https://www.docker.com"><img src="https://img.shields.io/badge/Docker-FBD5E0?style=for-the-badge&logo=docker&logoColor=A03A5C" alt="Docker"></a>
<a href="https://alpinelinux.org"><img src="https://img.shields.io/badge/Alpine_Linux-FBD5E0?style=for-the-badge&logo=alpinelinux&logoColor=A03A5C" alt="Alpine Linux"></a>
<a href="https://github.com/NoyaAdivi/evenly/pkgs/container/evenly"><img src="https://img.shields.io/badge/GHCR-FBD5E0?style=for-the-badge&logo=github&logoColor=A03A5C" alt="GHCR"></a>
</p>

<p align="center"><b>CI / CD</b><br>
<a href="https://github.com/NoyaAdivi/evenly/actions"><img src="https://img.shields.io/badge/GitHub_Actions-D9F3E7?style=for-the-badge&logo=githubactions&logoColor=1F7350" alt="GitHub Actions"></a>
<a href="https://nodejs.org/api/test.html"><img src="https://img.shields.io/badge/node:test-D9F3E7?style=for-the-badge&logo=nodedotjs&logoColor=1F7350" alt="node:test"></a>
</p>

<p align="center"><b>ענן</b><br>
<a href="https://railway.com"><img src="https://img.shields.io/badge/Railway-FFD5C9?style=for-the-badge&logo=railway&logoColor=A8483A" alt="Railway"></a>
</p>

<a name="api"></a>
<p align="center"><a href="#run-locally"><img src="docs/readme/api-he.svg" width="100%" alt="ה־API"></a></p>

| שיטה | נתיב | מה זה עושה |
|---|---|---|
| `GET` | [`/`](https://evenly-app.up.railway.app) | ממשק ווב פסטלי עם 10 דרכים לחלק: סריקת קבלה, לפי מנה, אוכל ושתייה, קישור קבוצתי, שווה, אחוזים, חלקים, סכומים מדויקים, לילות במלון והוצאות טיול |
| `GET` | [`/health`](https://evenly-app.up.railway.app/health) | סטטוס, גרסה, SHA של הקומיט, זמן ריצה |
| `POST` | `/api/split` | חלוקת חשבון: שווה (`equal`), לילות (`nights`), לפי מנות (`items`), אחוזים (`percent`), חלקים (`shares`), סכומים מדויקים (`exact`) או קטגוריות (`pools`, למשל שתייה רק בין מי ששתה), עם טיפ (`tipPercent`), יום הולדת (`treat`, האחרים משלמים עליו) ועיגול (`roundTo`, בלי מטבעות) |
| `POST` | `/api/settle` | הוצאות טיול עם כמה משלמים, להכי מעט העברות (מי מעביר למי) |
| `POST` | `/api/receipt/parse` | הופך טקסט של קבלה סרוקה (עברית או אנגלית) למנות עם קטגוריה, סכום ודמי שירות |
| `POST` | `/api/rooms` | פתיחת קישור קבוצתי (נשמר 24 שעות בזיכרון) |
| `GET` | `/api/rooms/:id` | מצב חי: מנות, מי סימן מה, וסכומים |
| `POST` | `/api/rooms/:id/claim` | חבר מסמן מנה כשלו (`/join` מוסיף שם) |

> כל `POST /api/*` מוגבל ל־300 בקשות בדקה לכל משתמש. מעבר לזה ה־API עונה `429` עם הכותרת `Retry-After`.

</div>

```bash
curl -X POST https://evenly-app.up.railway.app/api/split \
  -H "content-type: application/json" \
  -d '{"total":1200,"mode":"nights","guests":[{"name":"Noya","nights":3},{"name":"Dana","nights":1}]}'
```
```json
{ "currency": "ILS", "mode": "nights", "total": 1200,
  "shares": [ { "name": "Noya", "amount": 900 }, { "name": "Dana", "amount": 300 } ] }
```

<div dir="rtl">

<a name="run-locally"></a>
<p align="center"><a href="#deploy-setup"><img src="docs/readme/run-he.svg" width="100%" alt="הרצה מקומית"></a></p>

**עם Docker:**

</div>

```bash
docker compose up --build
# open http://localhost:3000
```

<div dir="rtl">

**עם Node 20 ומעלה:**

</div>

```bash
npm install
npm test
npm start
```

<div dir="rtl">

<a name="deploy-setup"></a>
<p align="center"><a href="#contact"><img src="docs/readme/deploy-he.svg" width="100%" alt="הגדרת פריסה"></a></p>

1. ב־[Railway](https://railway.com) יוצרים פרויקט מהריפו הזה בגיטהאב. הוא בונה את ה־**Dockerfile** לבד.
2. ב־**Settings** של השירות: Networking ← **Generate Domain**, ב־Deploy כותבים Healthcheck Path `/health`, וב־Source מדליקים **Wait for CI** כדי שיעלה רק אחרי שהבדיקות עברו.
3. מוסיפים את כתובת ה־Railway כ־Variable בשם `APP_URL` ב־[Settings → Variables → Actions](https://github.com/NoyaAdivi/evenly/settings/variables/actions), כדי שהפייפליין יחכה עד שהגרסה החדשה באוויר.

> [!TIP]
> שירותים ב־Railway לא נרדמים, אז הקישור הקבוצתי נשאר חי לאורך כל הארוחה.

<details>
<summary><b>📂 מבנה הפרויקט</b></summary>

</div>

```
├── .github/workflows/
│   ├── ci.yml          בדיקות על Node 20 ו־22, בניית Docker, בדיקת עשן
│   └── deploy.yml      העלאה ל־GHCR, פריסה ל־Railway, המתנה ל־/health
├── src/
│   ├── split.js        לוגיקת החלוקה (מדויק עד האגורה)
│   ├── receipt.js      הופך טקסט של קבלה סרוקה למנות
│   ├── settle.js       הוצאות טיול במינימום העברות
│   ├── rooms.js        קישורים קבוצתיים חיים (24 שעות בזיכרון)
│   ├── app.js          אפליקציית Express, נתיבים, הגבלת בקשות וכותרות אבטחה
│   └── server.js       נקודת הכניסה עם כיבוי מסודר
├── public/             ממשק ווב בפסטל, אפשר להתקין (sw.js + manifest)
├── test/               בדיקות יחידה ו־API
├── docs/               עיצובי README ותמונות שיתוף
├── Dockerfile          רב שלבי, בלי root, עם HEALTHCHECK
└── docker-compose.yml
```

<div dir="rtl">
</details>

<a name="contact"></a>
<p align="center"><a href="https://www.linkedin.com/in/noya-adivi/"><img src="docs/readme/footer-he.svg" width="100%" alt="נבנה על ידי נויה עדיבי"></a></p>

<p align="center">
  <a href="https://evenly-app.up.railway.app"><img src="https://img.shields.io/badge/%D7%9C%D7%A4%D7%AA%D7%95%D7%97_%D7%90%D7%AA_Evenly-FFD5C9?style=for-the-badge&logo=googlechrome&logoColor=A8483A" alt="demo"></a>
  <a href="https://www.linkedin.com/in/noya-adivi/"><img src="https://img.shields.io/badge/LinkedIn-DAD5FF?style=for-the-badge&logo=data:image/svg%2bxml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0iIzU1NDhDOCIgZD0iTTIwLjQ1IDIwLjQ1aC0zLjU2di01LjU3YzAtMS4zMy0uMDMtMy4wNC0xLjg1LTMuMDQtMS44NiAwLTIuMTQgMS40NS0yLjE0IDIuOTR2NS42N0g5LjM1VjloMy40MXYxLjU2aC4wNWMuNDgtLjkgMS42NC0xLjg1IDMuMzctMS44NSAzLjYgMCA0LjI3IDIuMzcgNC4yNyA1LjQ2djYuMjh6TTUuMzQgNy40M2EyLjA2IDIuMDYgMCAxIDEgMC00LjEzIDIuMDYgMi4wNiAwIDAgMSAwIDQuMTN6TTcuMTIgMjAuNDVIMy41NlY5aDMuNTZ2MTEuNDV6TTIyLjIyIDBIMS43N0MuNzkgMCAwIC43NyAwIDEuNzN2MjAuNTRDMCAyMy4yMy43OSAyNCAxLjc3IDI0aDIwLjQ1Yy45OCAwIDEuNzgtLjc3IDEuNzgtMS43M1YxLjczQzI0IC43NyAyMy4yIDAgMjIuMjIgMHoiLz48L3N2Zz4=" alt="LinkedIn"></a>
  <a href="https://noyaadivi.github.io/noya-website"><img src="https://img.shields.io/badge/%D7%AA%D7%99%D7%A7_%D7%A2%D7%91%D7%95%D7%93%D7%95%D7%AA-D9F3E7?style=for-the-badge&logo=githubpages&logoColor=1F7350" alt="Portfolio"></a>
  <a href="https://github.com/NoyaAdivi"><img src="https://img.shields.io/badge/%D7%A2%D7%95%D7%93_%D7%A4%D7%A8%D7%95%D7%99%D7%A7%D7%98%D7%99%D7%9D-FBD5E0?style=for-the-badge&logo=github&logoColor=A03A5C" alt="More projects"></a>
</p>

</div>
