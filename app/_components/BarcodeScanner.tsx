"use client";

import { Html5Qrcode } from "html5-qrcode";
import { useEffect, useRef } from "react";

export default function BarcodeScanner({
  onScan,
  onClose,
}: {
  onScan: (barcode: string) => void;
  onClose: () => void;
}) {
  const scannerRef = useRef<Html5Qrcode | null>(null);

  useEffect(() => {
    const scanner = new Html5Qrcode("barcode-reader");
    scannerRef.current = scanner;

    scanner
      .start(
        { facingMode: "environment" }, // rear camera
        { fps: 10, qrbox: { width: 250, height: 150 } },
        (decodedText) => {
          onScan(decodedText);
          scanner.stop();
        },
        () => {
          // ignore per-frame scan failures, this fires constantly while searching
        },
      )
      .catch((err) => console.error("Scanner start failed:", err));

    return () => {
      scanner.stop().catch(() => {});
    };
  }, [onScan]);

  return (
    <div>
      <div id="barcode-reader" style={{ width: "100%" }} />
      <button onClick={onClose}>Cancel</button>
    </div>
  );
}
