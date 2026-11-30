import { Mail } from 'lucide-react';
import type { ProfileData } from '../../types/profile';
import { safeUrl } from '../../utils/clipboard';
import { onBentoPointerMove } from '../../utils/spotlight';
import { SocialIcon } from '../social/SocialIcons';

interface ConnectSectionProps {
  profile: ProfileData;
  copiedKey: string | null;
  onCopy: (key: string, value: string) => void;
}

export function ConnectSection({ profile, copiedKey, onCopy }: ConnectSectionProps) {
  return (
    <section id="connect" className="section" aria-labelledby="connect-title">
      <header className="section__head">
        <span className="section__icon" aria-hidden="true">
          <Mail size={17} />
        </span>
        <h2 id="connect-title" className="section__title">Liên hệ</h2>
      </header>

      <div className="bento-card connect-card" onPointerMove={onBentoPointerMove}>
        <div className="connect__copy">
          <h3 className="connect__title">Góp ý &amp; Kết nối</h3>
          <p className="connect__desc">
            Nếu bạn muốn góp ý cho trang web hoặc kết nối trao đổi thêm, hãy liên hệ trực tiếp với mình qua các kênh bên cạnh.
          </p>
        </div>

        <div className="connect__list" aria-label="Kênh liên hệ">
          {profile.socials.map((s) => {
            const url = safeUrl(s.url);
            if (url) {
              return (
                <a
                  key={s.id}
                  className="social-card"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${s.label}: ${s.handle} (mở tab mới)`}
                >
                  <span className="social-card__icon" aria-hidden="true">
                    <SocialIcon platform={s.id} />
                  </span>
                  <span className="social-card__text">
                    <span className="social-card__label">{s.label}</span>
                    <span className="social-card__handle">{s.handle}</span>
                  </span>
                  <span className="social-card__trail" aria-hidden="true">↗</span>
                </a>
              );
            }

            const key = `social-${s.id}`;
            const isCopied = copiedKey === key;
            return (
              <button
                key={s.id}
                type="button"
                className={`social-card${isCopied ? ' is-copied' : ''}`}
                onClick={() => onCopy(key, s.handle)}
                aria-label={`Sao chép ${s.label}: ${s.handle}`}
              >
                <span className="social-card__icon" aria-hidden="true">
                  <SocialIcon platform={s.id} />
                </span>
                <span className="social-card__text">
                  <span className="social-card__label">{s.label}</span>
                  <span className="social-card__handle">{s.handle}</span>
                </span>
                <span className="social-card__trail" aria-hidden="true">
                  {isCopied ? 'Đã copy' : 'Copy'}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
