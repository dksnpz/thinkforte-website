import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig({
  // Default config: no incremental cache configured (the store has no ISR or
  // `use cache` routes yet). Add an R2/KV cache here later if you introduce
  // revalidated/cached data fetching.
});
