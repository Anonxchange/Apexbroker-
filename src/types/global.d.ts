export {};

declare global {
  interface Window {
    jQuery?: unknown;
    __APEX_BOOT_PAGE__?: () => void;
    __APEX_CLEANUP_PAGE__?: () => void;
    __APEX_SCROLL_TOP__?: () => void;
    __APEX_SCROLL_TO_HASH__?: (hash: string) => void;
  }
}
