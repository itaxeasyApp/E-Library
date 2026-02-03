import { NextResponse } from "next/server"
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

export async function POST(req: Request) {
  try {
    const body = await req.json()

    if (!Array.isArray(body)) {
      return NextResponse.json(
        { success: false, message: "Body must be an array" },
        { status: 400 }
      )
    }

    const result = await prisma.caseLaw.createMany({
      data: body.map((item: any) => ({
        tid: item.tid,
        title: item.title,
        docsource: item.docsource,

        // ✅ FIXED
        publishdate: item.publishdate
          ? new Date(item.publishdate).toISOString()
          : "",

        headline: item.headline,
        numcites: item.numcites ?? 0,
        numcitedby: item.numcitedby ?? 0,
        docsize: item.docsize,
        doctype: item.doctype,
        fragment: item.fragment ?? false,
        catids: item.catids ? String(item.catids) : null,
        category: item.category ?? null
      })),
      skipDuplicates: true
    })

    return NextResponse.json({
      success: true,
      inserted: result.count
    })
  } catch (error: any) {
    console.error("INSERT ERROR:", error)
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}
