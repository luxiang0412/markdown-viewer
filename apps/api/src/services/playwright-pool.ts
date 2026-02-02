import { chromium, type Browser, type BrowserContext, type Page } from 'playwright';

interface PooledPage {
  page: Page;
  inUse: boolean;
  lastUsed: number;
}

export class PlaywrightPool {
  private browser: Browser | null = null;
  private context: BrowserContext | null = null;
  private pages: PooledPage[] = [];
  private maxPages: number;
  private initPromise: Promise<void> | null = null;

  constructor(maxPages = 3) {
    this.maxPages = maxPages;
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

  async acquirePage(): Promise<Page> {
    await this.init();

    if (!this.context) {
      throw new Error('Browser context not initialized');
    }

    const availablePage = this.pages.find((p) => !p.inUse);
    if (availablePage) {
      availablePage.inUse = true;
      availablePage.lastUsed = Date.now();
      return availablePage.page;
    }

    if (this.pages.length < this.maxPages) {
      const page = await this.context.newPage();
      const pooledPage: PooledPage = {
        page,
        inUse: true,
        lastUsed: Date.now(),
      };
      this.pages.push(pooledPage);
      return page;
    }

    return new Promise((resolve) => {
      const checkInterval = setInterval(async () => {
        const available = this.pages.find((p) => !p.inUse);
        if (available) {
          clearInterval(checkInterval);
          available.inUse = true;
          available.lastUsed = Date.now();
          resolve(available.page);
        }
      }, 100);
    });
  }

  releasePage(page: Page): void {
    const pooledPage = this.pages.find((p) => p.page === page);
    if (pooledPage) {
      pooledPage.inUse = false;
    }
  }

  async close(): Promise<void> {
    for (const pooledPage of this.pages) {
      await pooledPage.page.close();
    }
    this.pages = [];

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

export const playwrightPool = new PlaywrightPool();
