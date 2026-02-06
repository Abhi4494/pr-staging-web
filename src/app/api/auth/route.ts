// app/api/auth/route.ts

import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const token = request.cookies.get(".AspNetCore.Cookies")?.value;

  return NextResponse.json({ isLoggedIn: !!token });
}
