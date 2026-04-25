import type { Metadata } from "next";
import { GenerateView } from "./generate-view";

export const metadata: Metadata = {
  title: "Generate",
  description: "Create from your listening data",
};

export default function GeneratePage() {
  return <GenerateView />;
}
