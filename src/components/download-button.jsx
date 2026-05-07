import { useState } from "react";
import { Button } from "@/components/ui/button";
import JSZip from "jszip";
import { saveAs } from "file-saver";

export function DownloadAllButton({ content, canvasRef }) {
  const [downloading, setDownloading] = useState(false);

  const handleDownload = async () => {
    setDownloading(true);
    try {
      const zip = new JSZip();

      // Add copy as text
      zip.file(
        "copy.txt",
        `Platform: ${content.platform}\n\n${content.copy}\n\nHashtags: ${content.hashtags?.join(" ")}\nCTA: ${content.cta}`
      );

      // Add image if canvas is available
      if (canvasRef?.current) {
        const blob = await new Promise((resolve) =>
          canvasRef.current.toBlob(resolve, "image/png")
        );
        if (blob) {
          zip.file("banner.png", blob);
        }
      }

      // Add metadata
      zip.file(
        "metadata.json",
        JSON.stringify(
          {
            platform: content.platform,
            format: content.recommendedFormat,
            hashtags: content.hashtags,
            cta: content.cta,
            hook: content.hook,
            generatedAt: new Date().toISOString(),
          },
          null,
          2
        )
      );

      const blob = await zip.generateAsync({ type: "blob" });
      saveAs(blob, `crypto-content-${content.platform?.replace(/[^a-z]/gi, "")}-${Date.now()}.zip`);
    } catch (err) {
      console.error("Download failed:", err);
    }
    setDownloading(false);
  };

  return (
    <Button
      onClick={handleDownload}
      disabled={downloading}
      size="sm"
      className="h-7 gap-1.5 bg-gradient-to-r from-primary to-[#4da3e8] px-3 text-[11px] font-semibold text-primary-foreground"
    >
      {downloading ? "Packaging..." : "⬇ Download ZIP"}
    </Button>
  );
}
