
import jsPDF from "jspdf"

interface ValuationPDFData {
  title: string
  clientName: string
  clientAddress: string
  reportDate: string
  description: string
}

export function downloadValuationPDF(data: ValuationPDFData) {

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4"
  })

  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()

  const margin = 20

  /* =================================
     WATERMARK TEXT BACKGROUND
  ================================= */

  pdf.setTextColor(210, 220, 240)
  pdf.setFontSize(40)

  for (let y = 40; y < pageHeight; y += 60) {
    pdf.text("E-Library", pageWidth / 2, y, {
      align: "center",
      angle: 45
    })
  }

  /* reset color */
  pdf.setTextColor(0,0,0)

  /* =================================
     HEADER
  ================================= */

  let y = 20

  pdf.setFont("helvetica","bold")
  pdf.setFontSize(16)

  pdf.text("E-Library by iTaxEasy", margin, y)

  y += 6

  pdf.setFont("helvetica","normal")
  pdf.setFontSize(10)

  pdf.text("Website: https://elibrary.itaxeasy.com", margin, y)
  y += 5

  pdf.text("Contact: +91 8770877270", margin, y)
  y += 5

  pdf.text("Email: info@itaxeasy.com", margin, y)

  /* =================================
     CLIENT DETAILS RIGHT
  ================================= */

  let rightX = pageWidth - 80
  let rightY = 20

  pdf.text(`Client Name: ${data.clientName}`, rightX, rightY)
  rightY += 5

  pdf.text(`Address: ${data.clientAddress}`, rightX, rightY)
  rightY += 5

  pdf.text(`Report Date: ${data.reportDate}`, rightX, rightY)

  /* =================================
     LINE
  ================================= */

  y = 50

  pdf.setDrawColor(180)
  pdf.line(margin, y, pageWidth - margin, y)

  /* =================================
     TITLE
  ================================= */

  y += 15

  pdf.setFont("helvetica","bold")
  pdf.setFontSize(16)

  pdf.text(data.title, pageWidth / 2, y, { align: "center" })

  /* =================================
     CLIENT DETAILS
  ================================= */

  y += 15

  pdf.setFontSize(12)
  pdf.setFont("helvetica","bold")

  pdf.text("Client Request Details", margin, y)

  y += 8

  pdf.setFont("helvetica","normal")
  pdf.setFontSize(11)

  const messageLines = pdf.splitTextToSize(
    data.description,
    pageWidth - margin * 2
  )

  pdf.text(messageLines, margin, y)

  /* FIXED spacing */
  y += messageLines.length * 5 + 5

  /* =================================
     CERTIFICATE TEXT
  ================================= */

  const certificateText = `
This certificate is generated based on the information submitted by the client.

The Chartered Engineer has reviewed the request and the information provided
for certification purposes.

This document is issued for professional reference and documentation use.
`

  const certificateLines = pdf.splitTextToSize(
    certificateText,
    pageWidth - margin * 2
  )

  pdf.text(certificateLines, margin, y)

  /* =================================
     SIGNATURE
  ================================= */

  let signY = 230

  pdf.setFont("helvetica","bold")
  pdf.text("Certified By:", pageWidth - 70, signY)

  signY += 8

  pdf.setFont("helvetica","normal")
  pdf.text("Chartered Engineer (IEI)", pageWidth - 70, signY)

  signY += 6

  pdf.text("iTax Easy Private Limited", pageWidth - 70, signY)

  /* =================================
     SAVE
  ================================= */

  const fileName = data.title.replace(/ /g, "_") + ".pdf"

  pdf.save(fileName)
}