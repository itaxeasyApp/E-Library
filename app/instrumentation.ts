export async function register() {
  if (process.env.ENABLE_CRON_JOBS === "true") {
    await import("@/lib/cron-jobs");
  }
}
