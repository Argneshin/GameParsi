import { toSvgString } from "@goker/qr-code";

export function generateQR(url) {
  return toSvgString(url, {
    ecc: "M",
    render: {
      moduleSize: 6,
      margin: 2,
      darkColor: "#f5f5f5",
      lightColor: "transparent"
    }
  });
}
