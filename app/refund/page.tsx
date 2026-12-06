import type { Metadata } from "next";
import { RefundPage } from "../legal-page";
import { refundCopy } from "./copy";

export const metadata: Metadata = {
  ...refundCopy.tr.meta,
  alternates: { canonical: "https://alborapp.com/refund" },
};

export default function Refund() {
  return <RefundPage locale="tr" />;
}
