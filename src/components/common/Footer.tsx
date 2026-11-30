interface FooterProps {
  name: string;
  nickname: string;
  onBackToTop: () => void;
}

export function Footer({ name, nickname, onBackToTop }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <p className="site-footer__copy">
          © {new Date().getFullYear()} <strong>{name}</strong> ·{' '}
          <span className="site-footer__nick">@{nickname}</span>
        </p>

        <a
          id="back-to-top"
          className="site-footer__top"
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            onBackToTop();
          }}
        >
          <span>Lên đầu trang</span>
          <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  );
}
