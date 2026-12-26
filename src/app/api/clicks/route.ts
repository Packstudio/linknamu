import { connection } from "next/server";
import { profile } from "@/data/profile";
import { getClickCounts, incrementClick } from "@/lib/clicks";

const linkIds = profile.links.map((link) => link.id);

// 모든 링크의 클릭 수를 한 번에 돌려줍니다.
export async function GET() {
  await connection();
  try {
    return Response.json(await getClickCounts(linkIds));
  } catch (error) {
    console.error("클릭 수 조회 실패:", error);
    return Response.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

// 링크 하나의 클릭 수를 1 늘리고, 늘어난 값을 돌려줍니다.
export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const id = body?.id;
  if (typeof id !== "string" || !linkIds.includes(id)) {
    return Response.json({ error: "등록되지 않은 링크입니다." }, { status: 400 });
  }

  try {
    return Response.json({ [id]: await incrementClick(id) });
  } catch (error) {
    console.error("클릭 수 저장 실패:", error);
    return Response.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }
}
