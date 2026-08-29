import "./Footer.css";

const footerLinks = [
  { id: 1, label: "الرئيسية", href: "#home" },
  { id: 2, label: "قائمة البيتزا", href: "#menu" },
  { id: 3, label: "الأحجام", href: "#sizes" },
  { id: 4, label: "التقييمات", href: "#reviews" },
];

const workingHours = [
  {
    id: 1,
    days: "السبت — الخميس",
    hours: "11:00 صباحًا — 12:00 مساءً",
  },
  {
    id: 2,
    days: "الجمعة",
    hours: "1:00 ظهرًا — 1:00 صباحًا",
  },
];

const socialLinks = [
  { id: 1, label: "Instagram", shortName: "IG", href: "#" },
  { id: 2, label: "Facebook", shortName: "FB", href: "#" },
  { id: 3, label: "TikTok", shortName: "TK", href: "#" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer" dir="rtl">
      <img
        className="site-footer__pizza"
        src="/Menu/MainPizzaMenu.png"
        alt=""
        draggable={false}
        aria-hidden="true"
      />

      <div className="site-footer__container">
        <div className="site-footer__cta">
          <div>
            
            <span className="site-footer__label">
              هل أنت جائع؟
            </span>

            <h2>
              جاهز لتجربة
              <br />
              <span>طعم لا يُقاوم؟</span>
            </h2>
          </div>

          <a className="site-footer__order" href="#">
            <span>تصفح القائمة</span>
            <span className="site-footer__order-arrow"> ← </span>
          </a>
        </div>

        <div className="site-footer__divider" />

        <div className="site-footer__content">
          <div className="site-footer__brand">
            <a href="#home" className="site-footer__logo">
              PIZZA<span>.</span>
            </a>

            <p>
              بيتزا محضّرة يوميًا من مكونات طازجة،
              لتمنحك طعمًا يستحق العودة.
            </p>

            <div className="site-footer__socials">
              {socialLinks.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  aria-label={social.label}
                >
                  {social.shortName}
                </a>
              ))}
            </div>
          </div>

          <div className="site-footer__column">
            <h3>روابط سريعة</h3>

            <nav>
              {footerLinks.map((link) => (
                <a key={link.id} href={link.href}>
                  <span>←</span>
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="site-footer__column">
            <h3>ساعات العمل</h3>

            <div className="site-footer__hours">
              {workingHours.map((item) => (
                <div key={item.id}>
                  <span>{item.days}</span>
                  <strong>{item.hours}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="site-footer__column">
            <h3>تواصل معنا</h3>

            <address className="site-footer__contact">
              <a href="tel:+970599000000">
                +970 599 000 000
              </a>

              <a href="mailto:hello@pizza.com">
                hello@pizza.com
              </a>

              <p>رام الله، فلسطين</p>
            </address>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            © {currentYear} Pizza. جميع الحقوق محفوظة.
          </p>

          <div>
            <a href="#privacy">سياسة الخصوصية</a>
            <a href="#terms">الشروط والأحكام</a>
          </div>
        </div>
      </div>
    </footer>
  );
}