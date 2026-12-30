"use client";
import { NextStudio } from "next-sanity/studio";
import config from "../../../sanity.config";

export default function StudioPage() {
  if (!process.env.NEXT_PUBLIC_SANITY_PROJECT_ID) {
    return (
      <main style={{ fontFamily: "system-ui", padding: 40, maxWidth: 640, margin: "0 auto", lineHeight: 1.6 }}>
        <h1>Sanity abhi connect nahi hua</h1>
        <p>Pehle sanity.io par free project banao, Project ID lo, aur Vercel (ya .env.local) mein
        <code> NEXT_PUBLIC_SANITY_PROJECT_ID </code> laga do. Phir ye page Studio ban jayega jahan se
        tum khud videos aur har section edit kar sakoge. Poori guide README.md mein hai.</p>
      </main>
    );
  }
  return <NextStudio config={config} />;
}
