/**
 * Streams that run only CUDA graph kernels, as (deviceId, streamId). Graphs that fork
 * during capture run branches on private streams, and some run even their main branch
 * on one, so a trace with many graphs shows hundreds of such streams. The viewer folds
 * them into one track per device.
 */
export const GRAPH_ONLY_STREAMS_SQL = `
  SELECT deviceId, streamId FROM CUPTI_ACTIVITY_KIND_KERNEL
  GROUP BY 1, 2 HAVING COUNT(graphId) = COUNT(*)
`;
