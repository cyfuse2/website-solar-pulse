import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";
import fs from "fs/promises";
import path from "path";

type ResetRecord = {
  email: string;
  token: string;
  expiresAt: number; // epoch ms
};

const STORE_PATH = path.join(process.cwd(), "data", "reset-tokens.json");

async function readStore(): Promise<ResetRecord[]> {
  try {
    const buf = await fs.readFile(STORE_PATH, "utf8");
    return JSON.parse(buf || "[]");
  } catch (e) {
    return [];
  }
}

async function writeStore(records: ResetRecord[]) {
  const data = JSON.stringify(records, null, 2);
  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
  await fs.writeFile(STORE_PATH, data, "utf8");
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = (body?.email || "").toString().trim().toLowerCase();
    if (!email) {
      return NextResponse.json({ ok: false, error: "Email é obrigatório" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      // Não revelar se email existe
      return NextResponse.json({ ok: true });
    }

    const token = crypto.randomBytes(24).toString("hex");
    const expiresAt = Date.now() + 60 * 60 * 1000; // 1 hora

    let store = await readStore();
    // remove anteriores do mesmo email
    store = store.filter((r) => r.email !== email);
    store.push({ email, token, expiresAt });
    await writeStore(store);

    // Em produção: enviar email com link. Aqui, retornamos o link para testes.
    const resetUrl = `${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/auth/reset/${token}`;
    return NextResponse.json({ ok: true, resetUrl });
  } catch (e) {
    return NextResponse.json({ ok: false, error: "Falha ao processar solicitação" }, { status: 500 });
  }
}