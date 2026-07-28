"use client";

import { Html5Qrcode } from "html5-qrcode";
import { useEffect, useRef, useState } from "react";

export default function BarcodeScanner({
  onScan,
  onClose,
}: {
  onScan: (barcode: string) => void;
  onClose: () => void;
}) {
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const isRunningRef = useRef(false);
  const onScanRef = useRef(onScan);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    onScanRef.current = onScan;
  });

  useEffect(() => {
    const scanner = new Html5Qrcode("barcode-reader", {
      useBarCodeDetectorIfSupported: true,
      verbose: false,
    });
    scannerRef.current = scanner;

    Html5Qrcode.getCameras()
      .then((devices) => {
        if (devices.length === 0) {
          setError("No camera found");
          setLoading(false);
          return;
        }

        const idx = devices.findIndex(
          (d) =>
            d.label?.toLowerCase().includes("back") ||
            d.label?.toLowerCase().includes("rear") ||
            d.label?.toLowerCase().includes("environment"),
        );
        const cameraId = idx >= 0 ? devices[idx].id : devices[0].id;

        scanner
          .start(
            cameraId,
            {
              fps: 20,
              qrbox: { width: 300, height: 150 },
              disableFlip: true,
            },
            (decodedText) => {
              onScanRef.current(decodedText);
              stopScanner();
            },
            () => {},
          )
          .then(() => {
            isRunningRef.current = true;
            setLoading(false);
          })
          .catch(() => {
            setError("Failed to start camera");
            setLoading(false);
          });
      })
      .catch(() => {
        setError("Camera access denied or unavailable");
        setLoading(false);
      });

    function stopScanner() {
      if (isRunningRef.current && scannerRef.current) {
        scannerRef.current
          .stop()
          .then(() => {
            isRunningRef.current = false;
          })
          .catch(() => {});
      }
    }

    return () => {
      stopScanner();
    };
  }, []);

  return (
    <div>
      {loading && <p>Initializing camera...</p>}
      {error && <p className="text-red-500">{error}</p>}
      <div id="barcode-reader" style={{ width: "100%" }} />
      <button onClick={onClose}>Cancel</button>
    </div>
  );
}
