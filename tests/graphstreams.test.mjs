import assert from "node:assert/strict";
import test from "node:test";
import initSqlJs from "sql.js";
import { GRAPH_ONLY_STREAMS_SQL } from "../src/graphstreams.ts";

const SQL = await initSqlJs();

test("streams running only graph kernels are listed per device", () => {
  const db = new SQL.Database();
  db.run("CREATE TABLE CUPTI_ACTIVITY_KIND_KERNEL (deviceId INTEGER, streamId INTEGER, graphId INTEGER)");
  // S7 mixes eager and graph kernels, so it stays its own track.
  for (const [deviceId, streamId, graphId] of [[0, 7, null], [0, 7, 1], [0, 100, 1], [0, 101, 2], [1, 7, 1]]) {
    db.run("INSERT INTO CUPTI_ACTIVITY_KIND_KERNEL VALUES (?, ?, ?)", [deviceId, streamId, graphId]);
  }
  const rows = db.exec(GRAPH_ONLY_STREAMS_SQL)[0].values.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  db.close();
  assert.deepEqual(rows, [[0, 100], [0, 101], [1, 7]]);
});
