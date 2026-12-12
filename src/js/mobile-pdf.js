import { getDocument, GlobalWorkerOptions } from 'pdfjs-dist';
import worker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
GlobalWorkerOptions.workerSrc = worker;
export async function renderPDF(data, container) {
  const task = getDocument({ data });
  try {
    const pdf = await task.promise;
    const page = await pdf.getPage(1);
    const viewport = page.getViewport({ scale: 2 });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    canvas.setAttribute('role', 'img');
    canvas.setAttribute(
      'aria-label',
      'Resume page. Open the original PDF for selectable text and links.',
    );
    await page.render({ canvas, canvasContext: canvas.getContext('2d'), viewport }).promise;
    container.append(canvas);
  } finally {
    await task.destroy();
  }
}
