// The page-flip package ships without type declarations. These cover the parts this site uses.
declare module 'page-flip' {
  export interface FlipSetting {
    startPage: number;
    size: 'fixed' | 'stretch';
    width: number;
    height: number;
    minWidth: number;
    maxWidth: number;
    minHeight: number;
    maxHeight: number;
    drawShadow: boolean;
    flippingTime: number;
    usePortrait: boolean;
    startZIndex: number;
    autoSize: boolean;
    maxShadowOpacity: number;
    showCover: boolean;
    mobileScrollSupport: boolean;
    clickEventForward: boolean;
    useMouseEvents: boolean;
    swipeDistance: number;
    showPageCorners: boolean;
    disableFlipByClick: boolean;
  }

  export interface WidgetEvent<T> {
    data: T;
    object: PageFlip;
  }

  export class PageFlip {
    constructor(inBlock: HTMLElement, setting: Partial<FlipSetting>);
    loadFromHTML(items: NodeListOf<HTMLElement> | HTMLElement[]): void;
    destroy(): void;
    flipNext(corner?: 'top' | 'bottom'): void;
    flipPrev(corner?: 'top' | 'bottom'): void;
    turnToPage(page: number): void;
    getPageCount(): number;
    getCurrentPageIndex(): number;
    getOrientation(): 'portrait' | 'landscape';
    getRender(): object;
    getUI(): object;
    on(event: 'flip', cb: (e: WidgetEvent<number>) => void): PageFlip;
    on(event: 'changeState', cb: (e: WidgetEvent<'user_fold' | 'fold_corner' | 'flipping' | 'read'>) => void): PageFlip;
    on(event: 'changeOrientation', cb: (e: WidgetEvent<'portrait' | 'landscape'>) => void): PageFlip;
    on(event: 'init' | 'update', cb: (e: WidgetEvent<unknown>) => void): PageFlip;
  }
}
