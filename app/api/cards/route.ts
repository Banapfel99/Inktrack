import { NextResponse } from "next/server";

// Cache für 1 Stunde
let cachedCards: any = null;
let cacheTime: number = 0;
const CACHE_DURATION = 60 * 60 * 1000; // 1 hour

export async function GET() {
  try {
    const now = Date.now();

    // Return cached data if available and fresh
    if (cachedCards && now - cacheTime < CACHE_DURATION) {
      return NextResponse.json(cachedCards, {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        },
      });
    }

    // Fetch fresh data from Lorcana API
    const response = await fetch("https://api.lorcana-api.com/cards/all", {
      next: { revalidate: 3600 }, // Revalidate every hour
    });

    if (!response.ok) {
      throw new Error("Failed to fetch cards from Lorcana API");
    }

    const cards = await response.json();

    // Update cache
    cachedCards = cards;
    cacheTime = now;

    return NextResponse.json(cards, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error("Error fetching cards:", error);
    
    // Return cached data if available, even if stale
    if (cachedCards) {
      return NextResponse.json(cachedCards, {
        headers: {
          "Cache-Control": "public, s-maxage=60, stale-while-revalidate=86400",
        },
      });
    }

    return NextResponse.json(
      { error: "Failed to fetch cards" },
      { status: 500 }
    );
  }
}
