import type { LiteralUnion, Tagged } from "type-fest";
import { defu } from "defu";
import pDefer from "p-defer";
import { warn } from "../utils";

export type RecaptchaCallback = "__vueRecaptchaLoaded";

export interface RecaptchaV2CommonOptions {
  sitekey: string;
  tabindex?: string;
  callback?: (response: string) => void;
  "expired-callback"?: () => void;
  "error-callback"?: (error: Error) => void;
}

export interface RecaptchaV2CheckboxOptions extends RecaptchaV2CommonOptions {
  theme?: "dark" | "light";
  size?: "compact" | "normal";
}

export interface RecaptchaV2InvisibleOptions extends RecaptchaV2CommonOptions {
  size: "invisible";
  badge?: "bottomright" | "bottomleft" | "inline";
}

export type RecaptchaV2Options = RecaptchaV2CheckboxOptions | RecaptchaV2InvisibleOptions;

export type WidgetID = Tagged<string, "widget-id">;

export interface GRecaptcha {
  render: (ele: Element, options: RecaptchaV2Options) => WidgetID;
  reset: (widgetId: WidgetID) => void;
  execute: ((widgetId: WidgetID) => void) &
    ((siteKey: string, options: { action: string }) => Promise<string>);
}

declare global {
  interface Window {
    grecaptcha: GRecaptcha & { enterprise?: GRecaptcha };
    __vueRecaptchaLoaded: () => void;
  }
}

export interface RecaptchaParams {
  render: LiteralUnion<"explicit", string>;
  hl?: string | undefined;
  trustedtypes?: "true" | undefined;
  onload?: RecaptchaCallback;
  [k: string]: string | undefined;
}

export interface ScriptLoaderOptionsInput {
  useRecaptchaNet?: boolean;
  recaptchaApiURL?: string;
  nonce?: string;
  params: RecaptchaParams;
}

export interface ScriptLoaderOptions {
  /**
   * you can use recaptcha.net instead of google.com, if you set recaptchaApiURL, this option will be ignored
   */
  useRecaptchaNet?: boolean;
  /**
   * you can use your own recaptcha api url, if you set this option, useRecaptchaNet will be ignored
   */
  recaptchaApiURL: string;
  /**
   * nonce for script tag
   */
  nonce?: string;
  /**
   * params for recaptcha api
   */
  params: RecaptchaParams;
}

export interface ScriptLoaderFactory {
  (options: ScriptLoaderOptions): () => void;
}

export interface NormalizedScriptLoaderFactory {
  (options: ScriptLoaderOptionsInput): () => void;
}

/**
 *  Helper function for define your own loadScript function
 */
export function defineScriptLoader(fn: ScriptLoaderFactory): NormalizedScriptLoaderFactory {
  return (options: ScriptLoaderOptionsInput) => {
    return fn(normalizeScriptLoaderOptions(options));
  };
}

export function getRecaptchaApiURL(
  script: "api.js" | "enterprise.js",
  options: Pick<ScriptLoaderOptionsInput, "recaptchaApiURL" | "useRecaptchaNet"> = {},
): string {
  return (
    options.recaptchaApiURL ??
    `https://www.${options.useRecaptchaNet ? "recaptcha.net" : "google.com"}/recaptcha/${script}`
  );
}

export function normalizeScriptLoaderOptions(
  options: ScriptLoaderOptionsInput,
): ScriptLoaderOptions {
  return {
    ...options,
    recaptchaApiURL: getRecaptchaApiURL("api.js", options),
  };
}

export const recaptchaLoaded = pDefer();
const ONLOAD_KEY: RecaptchaCallback = "__vueRecaptchaLoaded" as const;

if (typeof window !== "undefined") {
  window[ONLOAD_KEY] = () => {
    recaptchaLoaded.resolve();
  };
}

export function toQueryString(params: RecaptchaParams) {
  return new URLSearchParams(normalizeParams(params)).toString();
}

export function normalizeParams(raw: RecaptchaParams): string[][] {
  const params = defu(raw, { onload: ONLOAD_KEY, render: "explicit" });
  if (params.render === "onload") {
    warn("passing `onload` as `render` param is not allowed");
    params.render = "explicit";
  }

  if (params.onload !== ONLOAD_KEY) {
    warn("passing `onload` param with other value is not allowed");
    params.onload = ONLOAD_KEY;
  }

  return toStringPair(params);
}

export function toStringPair(params: RecaptchaParams): string[][] {
  return Object.entries(params).filter(
    (pair): pair is [string, string] => typeof pair[1] === "string",
  );
}

export function checkRecaptchaLoad(
  getRecaptcha: () => GRecaptcha | undefined = () => window.grecaptcha,
) {
  if (typeof window === "undefined") return false;

  const recaptcha = getRecaptcha();
  const isLoaded = !!recaptcha && Object.hasOwn(recaptcha, "execute");
  if (isLoaded) recaptchaLoaded.resolve();

  return isLoaded;
}
