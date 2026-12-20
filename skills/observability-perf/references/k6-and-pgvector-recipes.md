# k6 Load Testing & pgvector HNSW Recipes

## 1. k6 Ramping Arrival Rate & Saturation Knee Script

```javascript
import http from "k6/http";
import { check } from "k6";
import { SharedArray } from "k6/data";

const payloads = new SharedArray("queries", () => JSON.parse(open("./queries.json")));

export const options = {
  scenarios: {
    predictive_2x_stress: {
      executor: "ramping-arrival-rate",
      startRate: 20,
      timeUnit: "1s",
      preAllocatedVUs: 50,
      maxVUs: 400,
      stages: [
        { duration: "2m", target: 50 },   // 1x baseline peak
        { duration: "3m", target: 100 },  // 2x projected volume
        { duration: "2m", target: 250 },  // 5x spike / find saturation knee
        { duration: "1m", target: 0 },
      ],
    },
  },
  thresholds: {
    http_req_failed: ["rate<0.01"],
    http_req_duration: ["p(95)<250", "p(99)<600"],
  },
};

export default function () {
  const sample = payloads[Math.floor(Math.random() * payloads.length)];
  const res = http.post(`${__ENV.BASE_URL}/v1/search`, JSON.stringify(sample), {
    headers: { "Content-Type": "application/json" },
  });
  check(res, { "status 200": (r) => r.status === 200 });
}
```

## 2. pgvector HNSW Index & Per-Transaction Query Tuning

```sql
-- Build quantized halfvec HNSW index with sufficient build memory
SET maintenance_work_mem = '2GB';
CREATE INDEX CONCURRENTLY idx_docs_embedding_hnsw
  ON documents USING hnsw ((embedding::halfvec(1536)) halfvec_cosine_ops)
  WITH (m = 16, ef_construction = 128);

-- Safe per-transaction recall & filtered-scan tuning (never mutate globally)
BEGIN;
SET LOCAL hnsw.ef_search = 100;
SET LOCAL hnsw.iterative_scan = 'relaxed_order';
SELECT id, title
FROM documents
WHERE tenant_id = $1
ORDER BY embedding::halfvec(1536) <=> $2::halfvec(1536)
LIMIT 10;
COMMIT;
```
