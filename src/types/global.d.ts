export interface BBFundingApi {
  setModel: (model: 'eval' | 'instant' | string) => void;
  setSize: (size: string) => void;
  setSel: (id: string) => void;
  toggleComp: () => void;
  copyCoupon?: (badge: HTMLElement | null) => void;
  __synPatched?: boolean;
}

export interface BBSynApi {
  select: () => void;
  setSize: (size: string) => void;
  setSel: (id: string) => void;
  setGroup: (group: 'eval' | 'instant') => void;
}

export {};

declare global {
  interface Window {
    jQuery?: unknown;
    lenis?: {
      scrollTo?: (target: number | Element, opts?: Record<string, unknown>) => void;
    };
    BBFunding?: BBFundingApi;
    BBSyn?: BBSynApi;
    __APEX_BOOT_PAGE__?: () => void;
    __APEX_CLEANUP_PAGE__?: () => void;
    __APEX_SCROLL_TOP__?: () => void;
    __APEX_SCROLL_TO_HASH__?: (hash: string) => void;
  }
}
