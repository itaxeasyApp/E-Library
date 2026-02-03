// import { NextRequest, NextResponse } from "next/server";
// import { prisma } from "@/lib/prisma";

// export async function POST(req: NextRequest) {
//   try {
//     const body = await req.json();

//     const {
//       tid,
//       title,
//       docsource,
//       publishdate,
//       headline,
//       numcites,
//       numcitedby,
//       docsize,
//       doctype,
//       fragment,
//       catids,
//       category
//     } = body;

//     const caseLaw = await prisma.caseLaw.create({
//       data: {
//         tid,
//         title,
//         docsource,
//         publishdate,
//         headline,
//         numcites: numcites ?? 0,
//         numcitedby: numcitedby ?? 0,
//         docsize,
//         doctype,
//         fragment,
//         catids,
//         category
//       }
//     });

//     return NextResponse.json({
//       success: true,
//       data: caseLaw
//     });
//   } catch (error: any) {
//     console.error("Insert error:", error);
//     return NextResponse.json(
//       { success: false, error: error.message },
//       { status: 500 }
//     );
//   }
// }



// app/api/case-laws/insert/route.ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Expecting an array of case objects
    if (!Array.isArray(body)) {
      return NextResponse.json(
        { success: false, error: "Body must be an array of cases" },
        { status: 400 }
      );
    }

    const inserted: any[] = [];
    const skipped: any[] = [];

    for (const item of body) {
      const {
        tid,
        title,
        docsource,
        publishdate,
        headline,
        numcites,
        numcitedby,
        docsize,
        doctype,
        fragment,
        catids,
        category,
        taxSection,
      } = item;

      if (!tid || !title || !docsource || !publishdate) {
        skipped.push({ tid, reason: "Missing required fields" });
        continue;
      }

      try {
        const existing = await prisma.caseLaw.findUnique({
          where: { tid },
        });

        if (existing) {
          skipped.push({ tid, reason: "Already exists" });
          continue;
        }

        const created = await prisma.caseLaw.create({
          data: {
            tid,
            title,
            docsource,
            publishdate,
            headline: headline || null,
            numcites: numcites || 0,
            numcitedby: numcitedby || 0,
            docsize: docsize || null,
            doctype: doctype || null,
            fragment: fragment ?? false,
            catids: catids ? String(catids) : null,
            category: category || null,
            taxSection: taxSection || null,
          },
        });

        inserted.push(created);
      } catch (err) {
        console.error("Insert error for TID:", tid, err);
        skipped.push({ tid, reason: "DB error" });
      }
    }

    return NextResponse.json({
      success: true,
      insertedCount: inserted.length,
      skippedCount: skipped.length,
      inserted,
      skipped,
    });
  } catch (error: any) {
    console.error("Bulk insert failed:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Insert failed" },
      { status: 500 }
    );
  }
}