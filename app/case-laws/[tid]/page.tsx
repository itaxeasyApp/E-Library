import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getPublicCaseDetail } from "../actions";
import CasePageClient from "./CasePageClient";

interface PageProps {
  params: Promise<{ tid: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { tid } = await params;
  const caseId = Number(tid);

  if (!Number.isInteger(caseId)) {
    return {
      title: "Case Not Found | E-Library",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const result = await getPublicCaseDetail(caseId);

  if (!result.success) {
    return {
      title: "Case Not Found | E-Library",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const { title, docsource, publishdate } = result.data;

  return {
    title: `${title} | ${docsource} | E-Library`,
    description: `Legal case information for ${title}, including court source, publication date, citation information and research details.`,
    alternates: {
      canonical: `https://caselaw.co.in/case-laws/${caseId}`,
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function CasePage({ params }: PageProps) {
  const { tid } = await params;
  const caseId = Number(tid);

  if (!Number.isInteger(caseId)) {
    notFound();
  }

  const result = await getPublicCaseDetail(caseId);

  if (!result.success) {
    notFound();
  }

  return <CasePageClient publicCase={result.data} />;
}