export type GiftMediaOrientation = 'portrait' | 'landscape' | 'square';

export interface GiftShowcaseFrameInput {
  mediaWidth: number;
  mediaHeight: number;
  viewportWidth: number;
  viewportHeight: number;
}

export interface GiftShowcaseFrame {
  orientation: GiftMediaOrientation;
  width: number;
  height: number;
  isFullHeight: boolean;
  isFullWidth: boolean;
}

/**
 * يحدد اتجاه وسائط الهدية (عامودية / عرضية / مربعة) استناداً إلى أبعادها الحقيقية
 */
export function detectGiftMediaOrientation(
  width: number,
  height: number
): GiftMediaOrientation {
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return 'landscape';
  }
  if (height > width * 1.04) {
    return 'portrait';
  }
  if (width > height * 1.04) {
    return 'landscape';
  }
  return 'square';
}

/**
 * يحسب أبعاد عرض الهدية بدون قص أو حصر في إطار مربع:
 * - عامودية (portrait): تمتد على طول الشاشة مع الحفاظ على النسبة الطبيعية
 * - بالعرض (landscape): تمتد بعرض الشاشة الكامل فقط حسب ارتفاعها الطبيعي
 * - مربعة (square): تُعرض بحجم حر متوازن بدون إطار مربع
 */
export function computeGiftShowcaseFrame({
  mediaWidth,
  mediaHeight,
  viewportWidth,
  viewportHeight,
}: GiftShowcaseFrameInput): GiftShowcaseFrame {
  const safeVw = Math.max(1, Number.isFinite(viewportWidth) ? viewportWidth : 430);
  const safeVh = Math.max(1, Number.isFinite(viewportHeight) ? viewportHeight : 860);
  const orientation = detectGiftMediaOrientation(mediaWidth, mediaHeight);

  if (!Number.isFinite(mediaWidth) || !Number.isFinite(mediaHeight) || mediaWidth <= 0 || mediaHeight <= 0) {
    const fallbackH = Math.min(safeVh, Math.round((safeVw * 9) / 16));
    return {
      orientation: 'landscape',
      width: safeVw,
      height: fallbackH,
      isFullHeight: false,
      isFullWidth: true,
    };
  }

  const ratio = mediaWidth / mediaHeight;

  if (orientation === 'portrait') {
    // عامودية: تستفيد من كامل طول الشاشة مع الحفاظ التام على النسبة الأصلية
    let height = safeVh;
    let width = Math.round(height * ratio);
    if (width > safeVw) {
      width = safeVw;
      height = Math.round(width / ratio);
    }
    return {
      orientation,
      width,
      height,
      isFullHeight: height >= safeVh * 0.85,
      isFullWidth: width >= safeVw - 1,
    };
  }

  if (orientation === 'landscape') {
    // بالعرض فقط: تمتد على كامل عرض الشاشة بارتفاعها العرضي الطبيعي
    let width = safeVw;
    let height = Math.round(width / ratio);
    if (height > safeVh) {
      height = safeVh;
      width = Math.round(height * ratio);
    }
    return {
      orientation,
      width,
      height,
      isFullHeight: false,
      isFullWidth: width >= safeVw - 1,
    };
  }

  // مربعة: عرض حر بارز بدون حصر داخل صندوق مربع صغير
  const maxSquareSpan = Math.round(Math.min(safeVw * 0.86, safeVh * 0.56));
  return {
    orientation: 'square',
    width: maxSquareSpan,
    height: Math.round(maxSquareSpan / ratio),
    isFullHeight: false,
    isFullWidth: false,
  };
}

/**
 * قناع شفافية متدرج يحفظ وضوح المايكات العلوية عند عرض الهدايا العامودية (تكون شفافة من الأعلى)
 */
export function getGiftShowcaseMaskStyle(
  orientation: GiftMediaOrientation
): { maskImage: string; WebkitMaskImage: string } {
  if (orientation === 'portrait') {
    const mask =
      'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.06) 14%, rgba(0,0,0,0.28) 28%, rgba(0,0,0,0.74) 40%, black 48%, black 100%)';
    return { maskImage: mask, WebkitMaskImage: mask };
  }
  if (orientation === 'landscape') {
    const mask =
      'linear-gradient(to bottom, transparent 0%, black 7%, black 93%, transparent 100%)';
    return { maskImage: mask, WebkitMaskImage: mask };
  }
  const mask = 'radial-gradient(ellipse at center, black 70%, transparent 100%)';
  return { maskImage: mask, WebkitMaskImage: mask };
}

