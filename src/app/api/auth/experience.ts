import type { NextApiRequest, NextApiResponse } from "next";

type Data = {
  error?: string;
  success?: boolean;
};

export default function handler(req: NextApiRequest, res: NextApiResponse<Data>) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const {
    title,
    type,
    name,
    email,
    call,
    county,
    description,
    facebook,
    instagram,
    tiktok,
    youtube,
    ip,
    location,
  } = req.body;

  // ตัวอย่างตรวจสอบเบื้องต้น
  if (
    !title ||
    !Array.isArray(type) ||
    !name ||
    !email ||
    !call
  ) {
    return res.status(400).json({ error: "ข้อมูลไม่ครบหรือไม่ถูกต้อง" });
  }

  // ตรวจสอบ email แบบง่าย
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "รูปแบบอีเมลไม่ถูกต้อง" });
  }

  // ประมวลผลข้อมูลต่อ เช่น บันทึก DB หรือส่งเมล

  return res.status(200).json({ success: true });
}
