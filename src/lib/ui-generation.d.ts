export type GenerationVariant =
  | 'ui'
  | 'generation'
  | 'text'
  | 'small-text'
  | 'image'
  | 'auto'
  | 'transform'
  | 'scan'
  | 'analyze';

export type GenerationMode = 'skeleton' | 'skeleton-texts';

export interface GenerateOptions {
  variant?: GenerationVariant;
  mode?: GenerationMode;
  duration?: number;
  delay?: number;
  fadeAt?: number;
  fadeIn?: number;
  fadeBlur?: number;
  maxParts?: number;
  keys?: number;
  steps?: string[];
  done?: string;
  title?: string;
  onDone?: (el: Element) => void;
  [key: string]: unknown;
}

export interface GenerationRun {
  finished: Promise<void>;
  cancel: () => void;
  element: Element;
}

export function generate(element: Element, options?: GenerateOptions): GenerationRun;
export function auto(root?: Document | Element): void;
