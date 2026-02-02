import { chromium, type Browser, type BrowserContext } from 'playwright';
import type { ExportPdfOptions } from '@md2pdf/shared';
import { defaultExportOptions, paperSizeDimensions } from '@md2pdf/shared';
import { RendererService } from './renderer.service.js';
import { createPdfTemplate } from '../templates/pdf-template.js';

export class PdfExportService {
  private browser: Browser | null = null;
  private context: BrowserContext | null = null;
  private rendererService: RendererService;
  private initPromise: Promise<void> | null = null;

  constructor() {
    this.rendererService = new RendererService();
  }

  private async init(): Promise<void> {
    if (this.browser) return;

    if (this.initPromise) {
      await this.initPromise;
      return;
    }

    this.initPromise = this.initBrowser();
    await this.initPromise;
  }

  private async initBrowser(): Promise<void> {
    this.browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-setuid-sandbox'],
    });

    this.context = await this.browser.newContext({
      viewport: { width: 1200, height: 800 },
    });
  }

  async exportToPdf(
    markdown: string,
    options?: ExportPdfOptions,
    _theme?: string
  ): Promise<Buffer> {
    await this.init();

    if (!this.context) {
      throw new Error('Browser context not initialized');
    }

    const mergedOptions = { ...defaultExportOptions, ...options };
    const rendered = await this.rendererService.render(markdown);
    const html = createPdfTemplate(rendered.html, rendered.frontmatter);

    const page = await this.context.newPage();

    try {
      await page.setContent(html, { waitUntil: 'networkidle' });

      await page.waitForTimeout(500);

      await page.evaluate(() => {
        const mermaidElements = document.querySelectorAll('.mermaid-rendered svg');
        return mermaidElements.length > 0;
      });

      const paperSize = mergedOptions.paperSize || 'A4';
      const dimensions = paperSizeDimensions[paperSize];

      const pdfBuffer = await page.pdf({
        format: paperSize,
        width: mergedOptions.landscape ? dimensions.height : dimensions.width,
        height: mergedOptions.landscape ? dimensions.width : dimensions.height,
        margin: mergedOptions.margin,
        printBackground: mergedOptions.printBackground ?? true,
        scale: mergedOptions.scale ?? 1,
        displayHeaderFooter: mergedOptions.displayHeaderFooter ?? false,
        headerTemplate: mergedOptions.headerTemplate,
        footerTemplate: mergedOptions.footerTemplate,
        pageRanges: mergedOptions.pageRanges,
        preferCSSPageSize: mergedOptions.preferCSSPageSize ?? false,
      });

      return Buffer.from(pdfBuffer);
    } finally {
      await page.close();
    }
  }

  async close(): Promise<void> {
    if (this.context) {
      await this.context.close();
      this.context = null;
    }
    if (this.browser) {
      await this.browser.close();
      this.browser = null;
    }
    this.initPromise = null;
  }
}
