"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import DownloadHT from "./DownloadHT";

// @react-pdf/renderer is browser-only and heavy: load it on demand, never on the server.
const HallTicketPDF = dynamic(() => import("./HTpdf"), { ssr: false });

export default function HallTicketView() {
  const [student, setStudent] = useState(null);
  return (
    <div>
      <div className="w-full h-20 md:h-40"></div>
      <DownloadHT setStudent={setStudent} />
      {student && <HallTicketPDF setStudent={setStudent} studentData={student || {}} />}
    </div>
  );
}
