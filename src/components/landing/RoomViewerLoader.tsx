"use client";

import dynamic from "next/dynamic";

// Dynamic import for R3F — avoids SSR issues with Three.js/WebGL
const RoomViewer = dynamic(
  () => import("@/components/landing/RoomViewer"),
  { ssr: false }
);

export default function RoomViewerLoader() {
  return <RoomViewer />;
}
