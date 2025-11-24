import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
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
    const token = (body?.token || "").toString();
    const password = (body?.password || "").toString();
    if (!token || !password) {
      return NextResponse.json({ ok: false, error: "Token e nova senha são obrigatórios" }, { status: 400 });
    }

    const store = await readStore();
    const record = store.find((r) => r.token === token);
    if (!record) {
      return NextResponse.json({ ok: false, error: "Token inválido" }, { status: 400 });
    }
    if (Date.now() > record.expiresAt) {
      // remove expirado
      await writeStore(store.filter((r) => r.token !== token));
      return NextResponse.json({ ok: false, error: "Token expirado" }, { status: 400 });
    }

    const user = await prisma.user.findUnique({ where: { email: record.email } });
    if (!user) {
      // limpeza defensiva
      await writeStore(store.filter((r) => r.token !== token));
      return NextResponse.json({ ok: false, error: "Usuário não encontrado" }, { status: 404 });
    }

    const hash = await bcrypt.hash(password, 10);
    await prisma.user.update({ where: { id: user.id }, data: { password: hash } });

    // remove token após uso
    await writeStore(store.filter((r) => r.token !== token));

    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ ok: false, error: "Falha ao redefinir senha" }, { status: 500 });
  }
}