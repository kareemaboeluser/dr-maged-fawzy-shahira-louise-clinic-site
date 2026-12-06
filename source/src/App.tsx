const SERVICES = ['باطنة', 'أمراض الكلى', 'السكر', 'طب الأطفال', 'حديثي الولادة'];

export function App() {
  return (
    <div className="d" dir="rtl">
      <a className="d-skip" href="#doctors">تخطَّ إلى الأطباء</a>
      <header className="d-top">
        <div className="d-top-in">
          <span className="d-name">د. ماجد فوزي <i>و</i> د. شهيرة لويز</span>
          <span className="d-spec">عيادة الباطنة والكلى وطب الأطفال</span>
        </div>
      </header>
      <section className="d-hero">
        <div className="d-hero-in">
          <p className="d-lab">عيادة واحدة · تخصصان</p>
          <h1><span>الباطنة والكلى</span><span className="d-amp">و</span><span>طب الأطفال</span></h1>
          <ul className="d-chips">{SERVICES.map((s) => <li key={s}>{s}</li>)}</ul>
        </div>
      </section>
      <section className="d-hours">
        <div className="d-hours-in">
          <div><span className="d-lab">المواعيد</span><p>كل يوم ما عدا الجمعة</p></div>
          <div className="d-hours-n"><span className="d-time">١٢ — ٤</span><span className="d-time-k">الظهر</span></div>
          <div className="d-hours-n"><span className="d-time">٦ — ١٢</span><span className="d-time-k">مساءً</span></div>
        </div>
      </section>
      <section className="d-doctors" id="doctors">
        <article className="d-doc">
          <span className="d-lab">استشاري</span>
          <h2>د. ماجد فوزي</h2>
          <p className="d-doc-role">استشاري الأمراض الباطنة، مستشفى أحمد ماهر التعليمي</p>
          <p className="d-doc-body">الزمالة المصرية لأمراض الكلى. عضو المجموعة لمرضى السكر، وعضو الجمعية المصرية لأمراض الكلى.</p>
        </article>
        <article className="d-doc d-doc-alt">
          <span className="d-lab">استشارية</span>
          <h2>د. شهيرة لويز</h2>
          <p className="d-doc-role">استشاري طب الأطفال وحديثي الولادة</p>
          <p className="d-doc-body">عضو الجمعية المصرية لطب الأطفال.</p>
        </article>
      </section>
      <section className="d-book">
        <div className="d-book-in">
          <div>
            <span className="d-lab">الحجز</span>
            <a className="d-big" href="tel:+201275574553" dir="ltr">0127 557 4553</a>
          </div>
          <div className="d-tels">
            <a href="tel:0227474381" dir="ltr">02 2747 4381</a>
            <a href="tel:0227475230" dir="ltr">02 2747 5230</a>
          </div>
          <a className="d-wa" href="https://wa.me/201275574553">احجز على واتساب</a>
        </div>
        <p className="d-note">العنوان غير منشور على الموقع القديم للعيادة.</p>
      </section>
      <footer className="d-foot"><p>تصميم عرض غير رسمي. البيانات من الموقع القديم للعيادة.</p></footer>
    </div>
  );
}
