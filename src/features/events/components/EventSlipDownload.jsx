"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import EventSlip from "./EventSlip";

export default function EventSlipDownload({ event, slipData }) {
  return (
    <PDFDownloadLink
      document={<EventSlip data={event} studentData={slipData} />}
      fileName={`EventSlip_${event.eventName}.pdf`}
      className="inline-flex w-full max-w-md justify-center items-center px-4 py-3 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition"
    >
      {({ loading }) => (loading ? "Preparing PDF..." : "Download Slip")}
    </PDFDownloadLink>
  );
}
