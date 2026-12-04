/** 与 @kne/table-view 列轨道语义对齐：width 定宽，span 为 fr 比例 */

export const DEFAULT_TITLE_WIDTH = 160;
export const DEFAULT_COLUMN_MIN_WIDTH = 120;

export const parseColumnWidth = width => {
  if (width == null || width === '') {
    return 0;
  }
  if (typeof width === 'number' && !Number.isNaN(width)) {
    return width;
  }
  if (typeof width === 'string') {
    const trimmed = width.trim();
    const pxMatch = trimmed.match(/^([\d.]+)px$/i);
    if (pxMatch) {
      return parseFloat(pxMatch[1]);
    }
    const num = parseFloat(trimmed);
    if (!Number.isNaN(num)) {
      return num;
    }
  }
  return 0;
};

/** 列显示比例：优先 span，其次 ratio（同义） */
export const getColumnSpan = column => {
  const raw = column?.span ?? column?.ratio;
  if (typeof raw === 'number' && raw > 0) {
    return raw;
  }
  const n = Number(raw);
  if (!Number.isNaN(n) && n > 0) {
    return n;
  }
  return 1;
};

/**
 * 单列轨道（对齐 table-view）：
 * - width：定宽 px
 * - 否则用 span/ratio 作为 fr 比例；未设 min 时用 minmax(0, Nfr)，比例才能肉眼看出差异
 */
export const getColumnTrack = (column, { defaultMin = DEFAULT_COLUMN_MIN_WIDTH } = {}) => {
  const widthPx = parseColumnWidth(column?.width);
  if (widthPx > 0) {
    return `${widthPx}px`;
  }
  const span = getColumnSpan(column);
  const minPx = parseColumnWidth(column?.min);
  if (minPx > 0) {
    return `minmax(${minPx}px, ${span}fr)`;
  }
  return `minmax(0, ${span}fr)`;
};

export const getColumnMinWidthPx = (column, { defaultMin = DEFAULT_COLUMN_MIN_WIDTH } = {}) => {
  const widthPx = parseColumnWidth(column?.width);
  if (widthPx > 0) {
    return widthPx;
  }
  const minPx = parseColumnWidth(column?.min);
  if (minPx > 0) {
    return minPx;
  }
  // 无显式 min 时按比例估算滚动最小宽，避免全 0
  return Math.max(48, defaultMin * getColumnSpan(column));
};

/**
 * @param {object} params
 * @param {number|string} [params.titleWidth] 行标题列宽
 * @param {Array} params.columns 选项列 / 单元格列（含 width / span / min）
 */
export const getMatrixGridTemplate = ({ titleWidth, columns = [] } = {}) => {
  const titlePx = parseColumnWidth(titleWidth) || DEFAULT_TITLE_WIDTH;
  // field 模式无列：行标题 + 右侧填写区（勿只留标题列，否则 grid-column:2 无处可放）
  if (!columns.length) {
    return `${titlePx}px minmax(0, 1fr)`;
  }
  return [`${titlePx}px`, ...columns.map(col => getColumnTrack(col))].join(' ');
};

/** 仅选项/单元格列（不含行标题），供 RadioGroup 等内层网格 */
export const getMatrixOptionGridTemplate = (columns = []) => columns.map(col => getColumnTrack(col)).join(' ') || 'minmax(0, 1fr)';

export const getMatrixMinWidthPx = ({ titleWidth, columns = [] } = {}) => {
  const titlePx = parseColumnWidth(titleWidth) || DEFAULT_TITLE_WIDTH;
  if (!columns.length) {
    return titlePx + DEFAULT_COLUMN_MIN_WIDTH;
  }
  return columns.reduce((sum, col) => sum + getColumnMinWidthPx(col), titlePx);
};
