# Huzaifa Aslam — Portfolio (Next.js + Sanity)

Ye tumhara naya portfolio hai: Hassan Mohsin style design, Mahin style organized
sections (Long Form, Short-Form, Podcast, Typography, Salon & Wedding),
aur Sanity CMS taake tum khud har section ki videos aur text badal sako.
Jab tak Sanity connect nahi hota, website default content ke saath bilkul
theek chalti hai.

## Step 1 — Sanity account aur project banao (5 minute, free).

1. https://www.sanity.io par jao, apni email (aslamhuzaifa5@gmail.com) se
   free account banao.
2. "Create project" karo, naam rakho `Huzaifa Portfolio`, dataset `production`
   rehne do.
3. Project ban jaye to us ki **Project ID** copy kar lo
   (sanity.io/manage → tumhara project → Project ID wahan likhi hoti hai).

## Step 2 — Vercel par deploy karo (purana portfolio replace).

Sab se asaan tareeqa GitHub hai:

1. GitHub par ek naya repo banao, masalan `huzaifa-portfolio`.
2. Is folder ka saara code us repo mein daal do
   (GitHub website par "uploading an existing file" se bhi ho jayega,
   lekin `node_modules` aur `.next` folder NA daalna).
3. Vercel dashboard kholo → apna purana portfolio project
   (huzaifa-portfolio-ebon) kholo → **Settings → Git** mein ja kar
   repo ko is naye GitHub repo se connect kar do.
   Is se purana link (huzaifa-portfolio-ebon.vercel.app) wahi rahega,
   bas andar naya portfolio aa jayega.
   - Agar Git connect mushkil lage: Vercel mein **Add New → Project** se
     naya project bhi bana sakte ho, lekin phir link badal jayega.
4. Deploy se pehle ya baad mein, Vercel project ki
   **Settings → Environment Variables** mein ye daalo:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID` = tumhari Project ID
   - `NEXT_PUBLIC_SANITY_DATASET` = `production`
5. Phir **Deployments → Redeploy** kar do taake nayi settings lag jayein.

## Step 3 — Sanity mein CORS allow karo (zaroori)

1. sanity.io/manage → tumhara project → **API** tab → **CORS origins**.
2. "Add CORS origin" mein apna Vercel link daalo:
   `https://huzaifa-portfolio-ebon.vercel.app`
   (aur agar custom domain lagao to woh bhi).
3. "Allow credentials" tick kar ke save kar do.
   Ye is liye hai taake Studio tumhari website par khul sake.

## Step 4 — Studio kholo aur content daalo

1. Browser mein kholo: `https://huzaifa-portfolio-ebon.vercel.app/studio`
2. Sanity account se login karo (wahi email jis se project banaya tha).
3. Left side par har section alag milega:
   - **Site Settings** — links, CV, WhatsApp, picture
   - **Hero** — naam, role line, description
   - **Video Section** — har section ki heading/description
   - **Video** — asal videos (neeche tareeqa hai)
   - **Service / Benefit / Achievement** — cards aur stats
   - **About / Contact** — about text aur WhatsApp chips

### Nayi video kaise daalein

1. Studio mein **Video** → upar pencil/+ icon se naya document banao.
2. **Video title** likho.
3. **Category** choose karo (Long Form / Short-Form / Podcast /
   Typography / Salon & Wedding) — video usi section mein jayegi.
4. **Video link** mein YouTube ya Instagram ka link paste karo.
5. Chaho to **Thumbnail** image bhi laga do (na lagao to simple card banega).
6. **Order** number do — chhota number pehle dikhega.
7. **Publish** dabao. Bas! Website par 1 minute ke andar video aa jayegi
   (page refresh kar ke dekho).

Koi video hatani ho to Studio mein woh Video document khol kar
neeche se **Delete** kar do, phir website khud update ho jayegi.

## Apne computer par chalana (optional)

```bash
npm install
cp .env.example .env.local   # phir .env.local mein Project ID daalo
npm run dev                  # http://localhost:3000
```

Studio local par: http://localhost:3000/studio
(Sanity CORS mein `http://localhost:3000` bhi add karna hoga.)

## Notes

- `SANITY_API_READ_TOKEN` sirf tab chahiye jab dataset private rakho.
  Normal public dataset ke liye zaroori nahi.
- Website har 60 second mein Sanity se fresh content check karti hai,
  is liye Publish ke baad thora sa wait kar ke refresh karo.
