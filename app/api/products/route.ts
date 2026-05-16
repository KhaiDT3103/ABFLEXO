import { NextResponse } from "next/server";
import db from "@/lib/db";

export async function GET() {
    try {
        const [products] = await db.query(`
            SELECT *
            FROM products
            ORDER BY created_at DESC
        `);

        return NextResponse.json(products);
    } catch (error) {
        console.log(error);

        return NextResponse.json(
            { message: "Server Error" },
            { status: 500 }
        );
    }
}