// // app/api/case-laws/sync/route.ts
// import { syncCasesFromAPI } from "@/lib/case-service.ts";

// export async function POST(req: Request) {
//   try {
//     const body = await req.json();

//     const query = body.query || "GST appeal";
//     const pages = body.pages || 2;
//     const year = body.year;

//     const result = await syncCasesFromAPI(query, pages, year);

//     return Response.json({
//       success: true,
//       message: "Cases synced from Indian Kanoon",
//       result
//     });
//   } catch (error: any) {
//     console.error("Sync API error:", error);
//     return Response.json(
//       { success: false, error: error.message },
//       { status: 500 }
//     );
//   }
// }




import { syncCasesFromAPI } from "@/lib/case-service";

let isSynced = false;

if (!isSynced) {
  isSynced = true;
  syncCasesFromAPI("(GST OR goods and services tax OR CESTAT)", 1)
    .then(() => console.log("✅ Auto sync done"))
    .catch(console.error);
}
