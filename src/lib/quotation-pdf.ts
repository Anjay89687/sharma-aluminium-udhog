import { jsPDF } from "jspdf";
import { formatDate, formatNPR } from "./utils";

export interface QuotationPdfData {
  reference: string;
  createdAt: string;
  status: string;
  fullName: string;
  phone: string;
  email?: string;
  projectLocation: string;
  serviceCategory: string;
  productName?: string;
  width?: number;
  height?: number;
  quantity: number;
  unit: string;
  description?: string;
  estimatedUnitPrice?: number;
  estimatedTotal?: number;
  lineItems?: Array<{
    description: string;
    dimensions?: string;
    quantity: number;
    unitPrice: number;
  }>;
  terms?: string;
  business: {
    businessName: string;
    address?: string;
    city?: string;
    phone?: string;
    email?: string;
    whatsappNumber?: string;
  };
}

export function generateQuotationPdf(data: QuotationPdfData): void {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 44;
  let y = 48;

  doc.setFillColor(17, 17, 17);
  doc.rect(0, 0, pageWidth, 108, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text(data.business.businessName || "Sharma Aluminium Udhyog", margin, y + 6);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(190, 192, 196);
  const subLines: string[] = [];
  if (data.business.address) subLines.push(data.business.address);
  else if (data.business.city) subLines.push(data.business.city);
  const contactLine = [data.business.phone, data.business.email]
    .filter(Boolean)
    .join("  |  ");
  if (contactLine) subLines.push(contactLine);
  subLines.forEach((line, idx) => doc.text(line, margin, y + 24 + idx * 14));

  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("QUOTATION", pageWidth - margin, y + 4, { align: "right" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(210, 212, 216);
  doc.text(`Ref: ${data.reference}`, pageWidth - margin, y + 22, { align: "right" });
  doc.text(`Date: ${formatDate(data.createdAt)}`, pageWidth - margin, y + 36, {
    align: "right",
  });
  doc.text(`Status: ${data.status}`, pageWidth - margin, y + 50, { align: "right" });

  y = 136;

  doc.setFillColor(247, 247, 247);
  doc.rect(margin, y, pageWidth - margin * 2, 86, "F");
  doc.setDrawColor(218, 221, 225);
  doc.rect(margin, y, pageWidth - margin * 2, 86, "S");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(82, 85, 90);
  doc.text("PREPARED FOR", margin + 14, y + 20);
  doc.text("PROJECT DETAILS", pageWidth / 2 + 8, y + 20);

  doc.setTextColor(17, 17, 17);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.text(data.fullName, margin + 14, y + 38);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.text(`Phone: ${data.phone}`, margin + 14, y + 54);
  if (data.email) doc.text(`Email: ${data.email}`, margin + 14, y + 68);

  doc.text(`Category: ${data.serviceCategory}`, pageWidth / 2 + 8, y + 38);
  doc.text(`Location: ${data.projectLocation}`, pageWidth / 2 + 8, y + 54);
  if (data.productName) {
    doc.text(`Product: ${data.productName}`, pageWidth / 2 + 8, y + 68);
  }

  y += 110;

  const colDesc = margin + 8;
  const colDim = pageWidth - 275;
  const colQty = pageWidth - 190;
  const colUnit = pageWidth - 135;
  const colTotal = pageWidth - margin - 8;

  doc.setFillColor(17, 17, 17);
  doc.rect(margin, y, pageWidth - margin * 2, 26, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.text("DESCRIPTION", colDesc, y + 17);
  doc.text("DIMENSIONS", colDim, y + 17);
  doc.text("QTY", colQty, y + 17, { align: "right" });
  doc.text("UNIT PRICE", colUnit, y + 17, { align: "right" });
  doc.text("AMOUNT", colTotal, y + 17, { align: "right" });
  y += 26;

  const dimsDefault =
    data.width && data.height ? `${data.width} x ${data.height} ${data.unit}` : "Custom";

  const rows =
    data.lineItems && data.lineItems.length > 0
      ? data.lineItems
      : [
          {
            description: data.productName
              ? `${data.serviceCategory} - ${data.productName}`
              : data.serviceCategory,
            dimensions: dimsDefault,
            quantity: data.quantity || 1,
            unitPrice: data.estimatedUnitPrice || 0,
          },
        ];

  let computedTotal = 0;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(17, 17, 17);

  rows.forEach((row, idx) => {
    const lineTotal = row.quantity * row.unitPrice;
    computedTotal += lineTotal;
    const rowHeight = 28;
    if (idx % 2 === 1) {
      doc.setFillColor(249, 250, 251);
      doc.rect(margin, y, pageWidth - margin * 2, rowHeight, "F");
    }
    doc.setDrawColor(229, 231, 235);
    doc.line(margin, y + rowHeight, pageWidth - margin, y + rowHeight);

    const descLines = doc.splitTextToSize(row.description, 200);
    doc.text(descLines[0] || row.description, colDesc, y + 18);
    doc.text(row.dimensions || "-", colDim, y + 18);
    doc.text(String(row.quantity), colQty, y + 18, { align: "right" });
    doc.text(row.unitPrice > 0 ? formatNPR(row.unitPrice) : "TBD", colUnit, y + 18, {
      align: "right",
    });
    doc.text(lineTotal > 0 ? formatNPR(lineTotal) : "TBD", colTotal, y + 18, {
      align: "right",
    });
    y += rowHeight;
  });

  const finalTotal =
    typeof data.estimatedTotal === "number" && data.estimatedTotal > 0
      ? data.estimatedTotal
      : computedTotal;

  y += 12;
  doc.setFillColor(247, 247, 247);
  doc.rect(pageWidth - margin - 220, y, 220, 32, "F");
  doc.setDrawColor(17, 17, 17);
  doc.line(pageWidth - margin - 220, y, pageWidth - margin, y);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10.5);
  doc.setTextColor(17, 17, 17);
  doc.text("ESTIMATED TOTAL", pageWidth - margin - 208, y + 20);
  doc.text(
    finalTotal > 0 ? formatNPR(finalTotal) : "Upon Site Visit",
    pageWidth - margin - 10,
    y + 20,
    { align: "right" }
  );

  y += 54;

  if (data.description) {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(82, 85, 90);
    doc.text("PROJECT NOTES", margin, y);
    y += 14;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(36, 36, 36);
    const noteLines = doc.splitTextToSize(data.description, pageWidth - margin * 2);
    doc.text(noteLines, margin, y);
    y += noteLines.length * 13 + 18;
  }

  const termsText =
    data.terms ||
    "1. Final price is subject to exact on-site measurement.\n2. Quotation validity and fabrication timeline will be confirmed upon approval.\n3. Currency: Nepalese Rupees (NPR).";
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(82, 85, 90);
  doc.text("TERMS & CONDITIONS", margin, y);
  y += 14;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.8);
  doc.setTextColor(68, 71, 76);
  const termsLines = doc.splitTextToSize(termsText, pageWidth - margin * 2);
  doc.text(termsLines, margin, y);

  const sigY = Math.max(y + termsLines.length * 12 + 64, 720);
  doc.setDrawColor(167, 169, 172);
  doc.line(margin, sigY, margin + 180, sigY);
  doc.line(pageWidth - margin - 180, sigY, pageWidth - margin, sigY);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.setTextColor(82, 85, 90);
  doc.text("Customer Signature", margin, sigY + 14);
  doc.text(
    `Authorized Signatory - ${data.business.businessName || "Sharma Aluminium Udhyog"}`,
    pageWidth - margin,
    sigY + 14,
    { align: "right" }
  );

  doc.save(`${data.reference}-quotation.pdf`);
}
