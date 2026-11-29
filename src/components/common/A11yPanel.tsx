import { useEffect } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import type { A11ySettings } from '../../hooks/useA11ySettings';
import { THEME_OPTIONS, type AuroraTheme } from '../../hooks/useTheme';
import type { QualityLevel } from '../../types/profile';

export type QualityPreference = 'auto' | QualityLevel;

interface A11yPanelProps {
  open: boolean;
  settings: A11ySettings;
  theme: AuroraTheme;
  qualityPref: QualityPreference;
  onToggle: (key: keyof A11ySettings) => void;
  onSetTheme: (t: AuroraTheme) => void;
  onSetQuality: (q: QualityPreference) => void;
  onClose: () => void;
}

const OPTIONS: { key: keyof A11ySettings; label: string; desc: string }[] = [
  { key: 'reduceMotion', label: 'Giảm chuyển động', desc: 'Tắt GSAP/Lenis và các hiệu ứng động.' },
  { key: 'highContrast', label: 'Tăng tương phản', desc: 'Làm rõ viền và độ tương phản chữ.' },
  { key: 'largeText', label: 'Cỡ chữ lớn', desc: 'Phóng to kích thước chữ toàn trang.' },
  { key: 'simplifyEffects', label: 'Giảm hiệu ứng nền', desc: 'Tắt WebGL Aurora và lớp ánh sáng nền.' }
];

const QUALITY_OPTIONS: { id: QualityPreference; label: string }[] = [
  { id: 'auto', label: 'Tự động' },
  { id: 'high', label: 'Cao' },
  { id: 'medium', label: 'Trung bình' },
  { id: 'low', label: 'Nhẹ' }
];

export function A11yPanel({
  open,
  settings,
  theme,
  qualityPref,
  onToggle,
  onSetTheme,
  onSetQuality,
  onClose
}: A11yPanelProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Cài đặt hiển thị và trợ năng"
      onClick={onClose}
    >
      <div className="cmd-modal" onClick={(e) => e.stopPropagation()}>
        <div className="term-head">
          <span className="term-title">
            <SlidersHorizontal size={16} aria-hidden="true" />
            <span>Trợ năng, Giao diện &amp; Chất lượng</span>
          </span>
          <button type="button" className="cmd-close" onClick={onClose} aria-label="Đóng cài đặt">
            <X size={16} />
          </button>
        </div>

        <div className="cmd-list a11y-panel__body">
          <div>
            <div className="cmd-group a11y-panel__label">CHỦ ĐỀ GIAO DIỆN</div>
            <div className="filter-bar a11y-panel__pills">
              {THEME_OPTIONS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={theme === t.id}
                  className={`filter-pill${theme === t.id ? ' is-active' : ''}`}
                  onClick={() => onSetTheme(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="cmd-group a11y-panel__label">CHẤT LƯỢNG ĐỒ HỌA (WEBGL)</div>
            <div className="filter-bar a11y-panel__pills">
              {QUALITY_OPTIONS.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  aria-pressed={qualityPref === q.id}
                  className={`filter-pill${qualityPref === q.id ? ' is-active' : ''}`}
                  onClick={() => onSetQuality(q.id)}
                >
                  {q.label}
                </button>
              ))}
            </div>
          </div>

          <div className="cmd-group a11y-panel__section">TRỢ NĂNG</div>
          {OPTIONS.map((opt) => {
            const active = settings[opt.key];
            return (
              <button
                key={opt.key}
                type="button"
                role="switch"
                aria-checked={active}
                className={`cmd-item${active ? ' is-selected' : ''}`}
                onClick={() => onToggle(opt.key)}
              >
                <span className="a11y-panel__opt">
                  <strong className="a11y-panel__opt-title">{opt.label}</strong>
                  <span className="a11y-panel__opt-desc">{opt.desc}</span>
                </span>
                <span className="cmd-group">{active ? 'BẬT' : 'TẮT'}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
