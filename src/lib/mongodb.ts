import dns from "node:dns/promises";
import { MongoClient } from "mongodb";

// 일부 Windows PC에서는 Node.js가 DNS 설정을 읽지 못하고 127.0.0.1에 물어봐서
// mongodb+srv 주소를 찾지 못합니다(querySrv ECONNREFUSED). 그때만 공용 DNS를 씁니다.
function fixWindowsDns() {
  const servers = dns.getServers();
  if (
    process.platform === "win32" &&
    servers.length === 1 &&
    servers[0] === "127.0.0.1"
  ) {
    dns.setServers(["1.1.1.1", "8.8.8.8"]);
  }
}

// 개발 중 코드가 다시 로드되어도 연결이 계속 늘어나지 않도록 하나만 만들어 재사용합니다.
const globalForMongo = globalThis as typeof globalThis & {
  _mongoClient?: MongoClient;
};

export function getDb() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI 환경 변수가 없습니다. .env.local을 확인하세요.");
  }

  if (!globalForMongo._mongoClient) {
    fixWindowsDns();
    globalForMongo._mongoClient = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
    });
  }

  // DB 이름은 MONGODB_URI에 적힌 것을 사용합니다.
  return globalForMongo._mongoClient.db();
}
