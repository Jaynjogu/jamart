export const runtime = "nodejs";

import pool from "@/lib/db";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const [rows] = await pool.query(
      `SELECT id, name, sale_price AS price, regular_price, image, thumbnail_url, 
              discount_percentage, rating, review_count
       FROM products
       ORDER BY id DESC`
    );
    return NextResponse.json(rows);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
