# Trackdown: January 2027 launch plan

Taiyar kiya: 25 December 2026. Naya brand lagaya: 28 December 2026. Website ka kaam ho chuka hai. Yeh plan batata hai ki live kaise jaana hai aur leads kaise laani hain.

## Mere 5 faisle

1. **Do cheezein aage rakhni hain: Smart Waste aur Smart School Bus.** Dono mein grahak ke paas kharidne ki majboori hai, kyunki rules GPS maangte hain. Simple GPS mein sirf price ki ladai hai.
2. **Indore Nagar Nigam ke peeche nahi jaana.** Uski gaadiyon mein GPS pehle se hai. Target: 50,000 se zyada aabaadi wale MP ke chhote sheher, aur unke garbage contractors.
3. **Schools ke liye January sahi samay hai.** Naya session April mein shuru hota hai, isliye faisla January se March ke beech hoga.
4. **Paid ads abhi nahi.** Pehle site live ho, form se 5 asli test leads aa jaayein, phir chhota budget.
5. **Jo saabit nahi kar sakte, woh site par nahi likhna.** Purane blog se banaye hue customer results hata diye hain. Asli grahak ke numbers milte hi daalenge.

## Live hone se pehle

| Kaam | Kaun | Kab tak |
|---|---|---|
| Hostinger mein dekhna ki plan chalu hai aur domain juda hai (25 Dec ko site band thi) | Aap | 28 Dec |
| Faisla: **nayi site live hogi** (repo wali Next.js site ki jagah) | Aap | Ho gaya, 25 Dec |
| Claude mein Hostinger connector jodna | Aap | 28 Dec |
| Neeche di hui baatein confirm karna | Aap | 3 Jan |
| `website@trackdown.in` mailbox banana (lead ka email isi se jaayega) | Aap | 3 Jan |
| Purani site aur database ka backup, phir nayi site upload | Claude, aapki haan ke baad | 5 Jan |
| Live site par form, WhatsApp, call aur 404 page ka test | Claude | 5 Jan |
| Google Search Console, Google Business Profile aur GA4 | Aap + Claude | 7 Jan |

### Aapse confirm karna hai

- Prices: ₹799, ₹999, ₹1,299, ₹1,499 aur ₹1,699 per vehicle per month
- Free installation aur month-to-month plan
- Ek gaadi mein lagbhag 1 ghante ki fitting, 10 second update, 90 din ki history
- Sensor ke numbers: fuel 1% (wired) aur 2% (wireless), temperature 0.5 degree
- Sales number 70243 41357 par WhatsApp hai ya nahi (abhi site ka WhatsApp 79990 20688 par jaata hai)
- AIS-140 certificate, agar hai. Tab tak site par approval ka daava nahi hai
- Software ka login link, tabhi menu mein "Log in" aayega
- Smart Waste aur School Bus ke kaunse features aap aaj de sakte hain
- Software company se agreement: apne brand naam se bechne ki permission
- GST number, company ka legal naam, logo ki original files, asli gaadi aur product photos, 2 ya 3 grahakon ke review

## Lead ka system

1. Form bharte hi lead server ki file mein save hoti hai: `trackdown-leads/leads.csv` (public folder ke bahar).
2. Uske baad email trackdown.in@gmail.com par jaata hai, ek-click call aur WhatsApp link ke saath.
3. Lead mein yeh bhi likha hota hai ki banda kis page, ad ya link se aaya.
4. **Niyam: office time mein 15 minute ke andar call.** Der hui to grahak agli company ko phone kar deta hai.
5. CSV ke `Status` column mein likhte rahein: New, Called, Demo, Quote, Won ya Lost.

## January ka kaam

| Hafta | Smart Waste | School Bus |
|---|---|---|
| 1 (4 se 10) | Site live. MP ke chhote sheheron aur contractors ki list | Indore, Dewas, Ujjain ke schools ki list |
| 2 (11 se 17) | mptenders.gov.in par roz "GPS", "solid waste", "vehicle tracking" dekhna | 10 schools ko call, checklist page bhejna |
| 3 (18 se 24) | 5 contractors ke saath demo | 5 school demo, 1 school mein ek route ka trial |
| 4 (25 se 31) | 1 ward ka trial proposal | Trial ka result dikhakar baaki schools ko quote |

**January ka target:** 30 enquiry, 10 demo, 2 trial. Yeh mera anumaan hai, purane data par based nahi. 31 January ko asli numbers dekhkar badlenge.

Pehla message (WhatsApp):

> Namaste, main Trackdown, Indore se bol raha hoon. School bus ke liye GPS aur parent app ke niyam ki ek chhoti checklist bhej raha hoon. 2 minute mein pata chal jaayega ki aapki bus mein kya baaki hai: https://trackdown.in/solutions/smart-school-bus#check

## Upload kaise hoga

1. `trackdown-upload.zip` taiyar hai. Code badle to `npm run build` chalakar `dist` se nayi zip banayein.
2. Server par purani site ka backup lein. Repo wali Next.js site bhi usi `public_html` mein chalti hai, isliye dono ek saath nahi chal sakti.
3. Zip ko `public_html` mein kholein, `.htaccess` ke saath. Purani `.htaccess` hatani hogi, warna Next.js site hi chalti rahegi.
4. PHP 7.4 ya usse naya chalu hona chahiye.
5. Ek test lead bhejein aur dekhein ki CSV aur email dono mein aayi.

GA4 chalu karne ke liye uska ID `src/data/site.js` mein `analyticsId` mein daalna hai.

## Sources

- [Solid Waste Management Rules, 2026 (Gazette)](https://static.pib.gov.in/WriteReadData/specificdocs/documents/2026/jan/doc2026129773501.pdf): rule 8(h)(ix), 17, 39(34), 39(35), 40
- [MP High Court school bus guidelines (PTI/Siasat)](https://www.siasat.com/hc-issues-guidelines-mandating-mp-school-buses-to-have-gps-tracking-cctv-3143181/)
- [Indore Collector, April 2026 (Amar Ujala)](https://www.amarujala.com/madhya-pradesh/indore/indore-news-collector-issues-strict-safety-guidelines-for-school-buses-and-student-security-2026-04-22)
