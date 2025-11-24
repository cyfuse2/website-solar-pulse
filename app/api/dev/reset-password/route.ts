import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Endpoint de desenvolvimento para atualizar senha de usuário no banco
// Segurança: este endpoint só funciona quando NODE_ENV === 'development'.
// Opcionalmente, defina uma chave em DEV_RESET_KEY para proteger o endpoint.

export async function POST(req: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not allowed in non-development environment" }, { status: 403 });
  }

  try {
    const body = await req.json();
    const email = body?.email;
    const password = body?.password;
    const key = body?.key;

    if (!email || !password) {
      return NextResponse.json({ error: "Missing email or password" }, { status: 400 });
    }

    // If DEV_RESET_KEY is set, require it for extra safety
    if (process.env.DEV_RESET_KEY && process.env.DEV_RESET_KEY !== key) {
      return NextResponse.json({ error: "Invalid key" }, { status: 401 });
    }

    // Buscar usuário no banco
    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    // Gerar novo hash e atualizar no banco
    const hash = await bcrypt.hash(password, 10);

    await prisma.user.update({
      where: { email },
      data: { password: hash },
    });

    return NextResponse.json({ ok: true, email, hash });
  } catch (err: any) {
    return NextResponse.json({ error: String(err?.message || err) }, { status: 500 });
  }
}
