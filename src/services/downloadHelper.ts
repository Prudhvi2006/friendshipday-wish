import { jsPDF } from 'jspdf';

/**
 * Downloads an HTMLCanvasElement as a PNG image using blob URLs.
 * Compatible with mobile browsers (iOS Safari, Chrome, Android, etc.) and desktop browsers.
 */
export async function downloadCanvasAsPNG(
  canvas: HTMLCanvasElement,
  filename = 'Dhanushka_Lifetime_Friendship_Certificate.png'
): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      canvas.toBlob(
        (blob) => {
          if (!blob) {
            // Fallback to dataURL if toBlob fails
            try {
              const dataUrl = canvas.toDataURL('image/png', 1.0);
              const link = document.createElement('a');
              link.download = filename;
              link.href = dataUrl;
              link.style.display = 'none';
              document.body.appendChild(link);
              link.click();
              setTimeout(() => {
                document.body.removeChild(link);
                resolve();
              }, 500);
            } catch (err) {
              reject(err);
            }
            return;
          }

          const blobUrl = URL.createObjectURL(blob);
          const link = document.createElement('a');
          link.download = filename;
          link.href = blobUrl;
          link.style.display = 'none';
          document.body.appendChild(link);
          link.click();

          setTimeout(() => {
            document.body.removeChild(link);
            URL.revokeObjectURL(blobUrl);
            resolve();
          }, 1000);
        },
        'image/png',
        1.0
      );
    } catch (err) {
      reject(err);
    }
  });
}

/**
 * Downloads an HTMLCanvasElement as an A4 Landscape PDF.
 */
export async function downloadCanvasAsPDF(
  canvas: HTMLCanvasElement,
  filename = 'Dhanushka_Lifetime_Friendship_Certificate.pdf'
): Promise<void> {
  return new Promise((resolve, reject) => {
    try {
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = 297;
      const pageHeight = 210;
      const margin = 8;
      const availW = pageWidth - margin * 2;
      const availH = pageHeight - margin * 2;

      const imgRatio = canvas.width / canvas.height;
      let drawW = availW;
      let drawH = drawW / imgRatio;

      if (drawH > availH) {
        drawH = availH;
        drawW = drawH * imgRatio;
      }

      const x = (pageWidth - drawW) / 2;
      const y = (pageHeight - drawH) / 2;

      // Dark background for PDF
      pdf.setFillColor(2, 6, 23);
      pdf.rect(0, 0, pageWidth, pageHeight, 'F');

      const imgData = canvas.toDataURL('image/jpeg', 0.98);
      pdf.addImage(imgData, 'JPEG', x, y, drawW, drawH);
      pdf.save(filename);
      resolve();
    } catch (err) {
      reject(err);
    }
  });
}

export interface ShareResult {
  success: boolean;
  method?: 'file-share' | 'link-share' | 'clipboard';
  aborted?: boolean;
  error?: string;
}

/**
 * Native Web Share with image file payload or fallback clipboard.
 */
export async function shareCertificate(
  canvas: HTMLCanvasElement,
  title = 'Our Forever Story — Friendship Certificate',
  text = 'Check out our Lifetime Best Friendship Certificate for Dhanushka! ❤️'
): Promise<ShareResult> {
  try {
    // 1. Try sharing actual image file if supported
    if (navigator.share) {
      const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'));
      if (blob && navigator.canShare) {
        try {
          const file = new File([blob], 'Dhanushka_Friendship_Certificate.png', { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              title,
              text,
              files: [file],
            });
            return { success: true, method: 'file-share' };
          }
        } catch {
          // Fall through to link share
        }
      }

      // 2. Try sharing url
      try {
        await navigator.share({
          title,
          text,
          url: window.location.href,
        });
        return { success: true, method: 'link-share' };
      } catch (err: any) {
        if (err.name === 'AbortError') {
          return { success: false, aborted: true };
        }
      }
    }

    // 3. Fallback: Copy to clipboard
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(window.location.href);
      return { success: true, method: 'clipboard' };
    }

    return { success: true, method: 'link-share' };
  } catch (err: any) {
    return { success: false, error: err.message };
  }
}
