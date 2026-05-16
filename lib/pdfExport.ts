export async function exportToPDF(fullName: string) {
  const element = document.getElementById("cv-preview");
  if (!element) return;

  const filename = `${fullName.toLowerCase().replace(/\s+/g, "-")}-cv.pdf`;
  const html2pdf = (await import("html2pdf.js")).default;

  await html2pdf()
    .set({
      margin: [15, 15, 15, 15] as [number, number, number, number],
      filename,
      image: { type: "jpeg" as const, quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, letterRendering: true },
      jsPDF: { unit: "mm" as const, format: "a4", orientation: "portrait" as const },
    })
    .from(element)
    .save();
}
