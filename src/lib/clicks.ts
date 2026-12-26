import { getDb } from "@/lib/mongodb";

export type ClickCounts = Record<string, number>;

type ClickDoc = { _id: string; count: number };

function clicks() {
  return getDb().collection<ClickDoc>("clicks");
}

export async function getClickCounts(ids: string[]): Promise<ClickCounts> {
  const docs = await clicks()
    .find({ _id: { $in: ids } })
    .toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}

// $inc는 DB에서 한 번에 처리되므로 동시에 눌러도 클릭이 누락되지 않습니다.
export async function incrementClick(id: string): Promise<number> {
  const doc = await clicks().findOneAndUpdate(
    { _id: id },
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return doc?.count ?? 0;
}
