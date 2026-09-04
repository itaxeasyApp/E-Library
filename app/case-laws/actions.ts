// "use server";

// import { prisma } from "@/lib/prisma";

// // Define interfaces to match the component expectations
// interface CaseDataSuccess {
//   success: true;
//   data: {
//     tid: number;
//     publishdate: string;
//     title: string;
//     doc: string;
//     numcites: number;
//     numcitedby: number;
//     docsource: string;
//     citetid: number;
//     divtype: string;
//     courtcopy: boolean;
//     query_alert: any;
//     agreement: boolean;
//   };
// }

// interface CaseDataError {
//   success: false;
//   error: string;
// }

// type CaseDetailResponse = CaseDataSuccess | CaseDataError;

// export async function getCaseDetail(tid: number): Promise<CaseDetailResponse> {
//   try {
//     const caseDetail = await prisma.caseDetail.findUnique({
//       where: { tid },
//       include: {
//         caseLaw: true, // Include the related case law data if needed
//       },
//     });

//     if (!caseDetail) {
//       return { success: false, error: "Case not found" };
//     }

//     // Format the response to match the expected structure
//     return {
//       success: true,
//       data: {
//         tid: caseDetail.tid,
//         publishdate: caseDetail.publishdate,
//         title: caseDetail.title,
//         doc: caseDetail.doc,
//         numcites: caseDetail.numcites,
//         numcitedby: caseDetail.numcitedby,
//         docsource: caseDetail.docsource,
//         citetid: caseDetail.citetid || 0,
//         divtype: caseDetail.divtype || "",
//         courtcopy: caseDetail.courtcopy,
//         query_alert: caseDetail.queryAlert || null,
//         agreement: caseDetail.agreement,
//       },
//     };
//   } catch (error) {
//     console.error("Error fetching case detail:", error);
//     return { success: false, error: "Failed to fetch case detail" };
//   }
// }

// export async function getPublicCaseDetail(tid: number) {
//   try {
//     const caseLaw = await prisma.caseLaw.findUnique({
//       where: { tid },
//       select: {
//         tid: true,
//         title: true,
//         publishdate: true,
//         docsource: true,
//         numcites: true,
//         numcitedby: true,
//         doctype: true,
//         headline: true,
//       },
//     });

//     if (!caseLaw) {
//       return {
//         success: false as const,
//         error: "Case not found",
//       };
//     }

//     return {
//       success: true as const,
//       data: {
//         tid: caseLaw.tid,
//         title: caseLaw.title,
//         publishdate: caseLaw.publishdate,
//         docsource: caseLaw.docsource,
//         numcites: caseLaw.numcites,
//         numcitedby: caseLaw.numcitedby,
//         divtype: caseLaw.doctype || "",
//         courtcopy: false,
//         headline: caseLaw.headline || "",
//       },
//     };
//   } catch (error) {
//     console.error(
//       "Error fetching public case detail:",
//       error
//     );

//     return {
//       success: false as const,
//       error: "Failed to fetch public case detail",
//     };
//   }
// }

"use server";

import { prisma } from "@/lib/prisma";
import { fetchCaseByTid } from "@/lib/kanoon-api";

// ============================================================
// TYPES
// ============================================================

interface CaseDataSuccess {
  success: true;
  data: {
    tid: number;
    publishdate: string;
    title: string;
    doc: string;
    numcites: number;
    numcitedby: number;
    docsource: string;
    citetid: number;
    divtype: string;
    courtcopy: boolean;
    query_alert: any;
    agreement: boolean;
  };
}

interface CaseDataError {
  success: false;
  error: string;
}

type CaseDetailResponse = CaseDataSuccess | CaseDataError;

// ============================================================
// FULL CASE DETAIL
// ============================================================
// This function fetches the complete judgment from the
// existing Indian Kanoon API.
//
// IMPORTANT:
// We do NOT modify the database here.
// ============================================================

export async function getCaseDetail(
  tid: number
): Promise<CaseDetailResponse> {
  try {
    // --------------------------------------------------------
    // Validate TID
    // --------------------------------------------------------

    if (!Number.isInteger(tid) || tid <= 0) {
      return {
        success: false,
        error: "Invalid case ID",
      };
    }

    // --------------------------------------------------------
    // Fetch complete case document from Indian Kanoon API
    // --------------------------------------------------------

    const caseData = await fetchCaseByTid(tid);

    if (!caseData) {
      return {
        success: false,
        error: "Case not found",
      };
    }

    // --------------------------------------------------------
    // Make sure the complete judgment document exists
    // --------------------------------------------------------

    if (!caseData.doc || typeof caseData.doc !== "string") {
      console.error(
        `Full judgment document missing for TID: ${tid}`
      );

      return {
        success: false,
        error: "Full judgment is not available for this case",
      };
    }

    // --------------------------------------------------------
    // Return data in the structure expected by CasePageClient
    // --------------------------------------------------------

    return {
      success: true,
      data: {
        tid: Number(caseData.tid ?? tid),

        publishdate: String(
          caseData.publishdate ?? ""
        ),

        title: String(
          caseData.title ?? ""
        ),

        doc: String(
          caseData.doc
        ),

        numcites: Number(
          caseData.numcites ?? 0
        ),

        numcitedby: Number(
          caseData.numcitedby ?? 0
        ),

        docsource: String(
          caseData.docsource ?? ""
        ),

        citetid: Number(
          caseData.citetid ?? 0
        ),

        divtype: String(
          caseData.divtype ?? ""
        ),

        courtcopy: Boolean(
          caseData.courtcopy ?? false
        ),

        query_alert:
          caseData.query_alert ?? null,

        agreement: Boolean(
          caseData.agreement ?? false
        ),
      },
    };
  } catch (error: any) {
    console.error(
      "Error fetching complete case detail:",
      error
    );

    console.error(
      "TID:",
      tid
    );

    console.error(
      "Error message:",
      error?.message
    );

    return {
      success: false,
      error:
        error?.message ||
        "Failed to fetch complete case detail",
    };
  }
}

// ============================================================
// PUBLIC CASE DETAIL
// ============================================================
// This function is used by the public SEO-friendly case page.
//
// IMPORTANT:
// Only public metadata is returned here.
// The complete judgment document is NOT returned.
// ============================================================

export async function getPublicCaseDetail(tid: number) {
  try {
    // --------------------------------------------------------
    // Validate TID
    // --------------------------------------------------------

    if (!Number.isInteger(tid) || tid <= 0) {
      return {
        success: false as const,
        error: "Invalid case ID",
      };
    }

    // --------------------------------------------------------
    // Get public metadata from CaseLaw
    // --------------------------------------------------------

    const caseLaw = await prisma.caseLaw.findUnique({
      where: {
        tid,
      },

      select: {
        tid: true,
        title: true,
        publishdate: true,
        docsource: true,
        numcites: true,
        numcitedby: true,
        doctype: true,
        headline: true,
      },
    });

    // --------------------------------------------------------
    // Case not found
    // --------------------------------------------------------

    if (!caseLaw) {
      return {
        success: false as const,
        error: "Case not found",
      };
    }

    // --------------------------------------------------------
    // Return ONLY public information
    // --------------------------------------------------------

    return {
      success: true as const,

      data: {
        tid: caseLaw.tid,

        title:
          caseLaw.title || "",

        publishdate:
          caseLaw.publishdate || "",

        docsource:
          caseLaw.docsource || "",

        numcites:
          Number(caseLaw.numcites ?? 0),

        numcitedby:
          Number(caseLaw.numcitedby ?? 0),

        divtype:
          caseLaw.doctype || "",

        courtcopy:
          false,

        headline:
          caseLaw.headline || "",
      },
    };
  } catch (error: any) {
    console.error(
      "Error fetching public case detail:",
      error
    );

    console.error(
      "TID:",
      tid
    );

    console.error(
      "Error message:",
      error?.message
    );

    return {
      success: false as const,
      error: "Failed to fetch public case detail",
    };
  }
}