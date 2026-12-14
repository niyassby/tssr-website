"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Button } from "@/components/ui/button";
import { PDFDownloadLink, PDFViewer } from "@react-pdf/renderer";
import { HallTicketPDFDocument, hallTicketQrValue } from "./HallTicketPDFRenderer";

const QR_OPTIONS = {
  errorCorrectionLevel: "M",
  type: "image/png",
  margin: 0,
  color: { dark: "#000000ff", light: "#ffffffff" },
};

export default function HallTicketPDF({ studentData }) {
  // Resolve the QR code image before rendering the PDF (react-pdf <Image> expects a real data URL).
  const qrValue = hallTicketQrValue(studentData);
  const [qr, setQr] = useState({ value: null, dataUrl: null });

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(qrValue, QR_OPTIONS)
      .then((dataUrl) => !cancelled && setQr({ value: qrValue, dataUrl }))
      .catch(() => !cancelled && setQr({ value: qrValue, dataUrl: null }));
    return () => {
      cancelled = true;
    };
  }, [qrValue]);

  const qrCodeDataURL = qr.value === qrValue ? qr.dataUrl : null;
  const document = <HallTicketPDFDocument studentData={studentData} qrCodeDataURL={qrCodeDataURL} />;

  return (
      <div className="border max-w-[220mm] mx-auto py-6 rounded-2xl flex flex-col items-center justify-center gap-3 m-2">
        <div className=" ">
          <PDFDownloadLink
          document={document}
          fileName={`HallTicket_${studentData?.registrationNo || "Download"}.pdf`}
        >
          {({ loading }) => (
            <Button disabled={loading || !qrCodeDataURL}>
              {loading || !qrCodeDataURL ? "Preparing PDF..." : "Download PDF"}
            </Button>
          )}
        </PDFDownloadLink>
        </div>
        <div className="bg-white w-full overflow-auto">
          <PDFViewer width="100%" height="800px" >
          {document}
        </PDFViewer>
        </div>
      </div>
  )
}
