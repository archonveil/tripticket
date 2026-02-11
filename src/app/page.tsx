import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="container">
      <Header />
      <Main />
      <Advantages />
      <HowItWorks />
      <Steps />
      <InfoBlock />
      <Footer />
    </div>
  );
}

const rustoreURl = "https://www.rustore.ru/catalog/app/com.example.trip_ticket_app";

const nav = [
  { title: "О нас", href: "#about" },
  { title: "О сервисе", href: "#services" },
  { title: "Советы", href: "#advice" },
];

const Header = () => {
  return (
    <header className="flex justify-between items-center pt-[23px]">
      <Image width={144} height={68.35} src="/svg/logo.svg" alt="Logo" />

      <div className="flex gap-[34px] items-center">
        <nav className="flex gap-[25px]">
          {nav.map((t, i) => (
            <Link
              className="text-white text-[17px] text-white font-medium transition hover:border-(--yellow) border-b border-[transparent]"
              href={t.href}
              key={i}
            >
              {t.title}
            </Link>
          ))}
        </nav>

        <Link href={""} className="btn outlined !rounded-[25px] !p-[13px_20px]">
          Telegram{" "}
        </Link>
      </div>
    </header>
  );
};

const Main = () => {
  return (
    <main className="flex flex-col items-center text-center mt-[41.8px]">
      <h1 className="text-(--white) text-[56px] font-bold uppercase leading-[100%] max-w-[803px]">
        Получайте путевой лист за 1 минуту через приложение!
      </h1>
      <p className="text-[#FDFDFDCC] text-[20px] mt-[16px] font-medium">
        Инструмент для оформления электронного путевого листа
      </p>
     <RustoreLink/>
    </main>
  );
};

const RustoreLink =  () => (
      <Link
        href={rustoreURl}
        className="btn mt-[32px] flex gap-5 !py-[13.5px] !rounded-[15px]"
      >
        <Image
          className="rounded-[16px]"
          src={"/svg/rustore.svg"}
          width={48}
          height={48}
          alt=""
        />
        <div>
          <span>Скачайте из</span>
          <h3 className="text-[24px] mt-2 text-start font-medium">RuStore</h3>
        </div>
      </Link>
)


const advantages = [
  {
    img: { src: "a1.png", w: 205, h: 205, c: "left-0 bottom-[15px]" },
    title: "Впервые",
    short: "На рынке России ",
  },
  {
    img: { src: "a2.png", w: 178, h: 178, c: "left-[7px] bottom-[21px]" },
    title: "Удобно и понятно",
    short: "Все в приложении",
  },
  {
    img: { src: "a3.png", w: 164, h: 187, c: "left-[18px] bottom-[15px]" },
    title: "Сканируй",
    short: "для быстрого перехода",
  },
];

const Advantages = () => {
  return (
    <section id="about" className="pt-[59.5px] pb-[72px]">
      <div className="flex flex-wrap gap-[20px]">
        {advantages.map((a, i) => (
          <div
            key={i}
            className="bg-(--white) h-[245px] flex-[1_1_200px] p-[16px_15px] rounded-[20px] relative"
          >
            <Image
              className={`absolute ` + a.img.c}
              src={`/img/` + a.img.src}
              width={a.img.w}
              height={a.img.h}
              alt=""
            />

            <div className="relative z-1 max-w-[145px] ml-auto">
              <h3 className="text-(--black) text-[24px] font-bold leading-full">
                {a.title}
              </h3>
              <p className="text-(--grey) text-[17px] leading-full leading-full">
                {a.short}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

const hinfo = [
  {
    title: "Регистрация через Telegram",
    p: "Откройте нашего бота в Telegram и авторизуйтесь. Это займёт всего несколько секунд — без лишних данных и сложных форм.",
  },
  {
    title: "Заполнение информации",
    p: "Укажите данные о водителе, автомобиле и маршруте. Всё просто и понятно — бот сам подскажет, что вводить.",
  },
  {
    title: "Получение путевого листа",
    p: "После проверки данных вы моментально получаете готовый путевой лист в формате PDF прямо в Telegram.",
    e: "*Ваши путевые листы сохраняются в боте — вы можете в любой момент переслать, распечатать или показать при проверке.",
  },
];
const HowItWorks = () => (
  <section id="services" className="pt-[45px] pb-[45px]">
    <h2 className="s-t">Как это работает</h2>
    <p className="s-p">
      Всего 3 простых шага — и ваш путевой лист у вас в Telegram
    </p>

    <div className="mt-[78px] flex flex-wrap gap-[21px]">
      {hinfo.map((h, i) => (
        <div
          key={i}
          className="flex-[1_1_250px] bg-(--white) p-[24px_37px] rounded-[20px]"
        >
          <h3 className="font-semibold text-[48px] leading-[100%]">{i + 1}</h3>
          <h4 className="font-bold text-[24px] text-(--black) leading-[100%] mt-[18px]">
            {h.title}
          </h4>
          <p className="text-(--grey) text-[17px] leading-[100%] font-medium mt-[10px]">
            {h.p}
          </p>

          {h.e && (
            <p className="mt-[101px] text-(--grey) text-[14px] leading-[100%] font-medium mt-[10px]">
              {h.e}
            </p>
          )}
        </div>
      ))}
    </div>
    <Link href={""} className="btn w-fit block mt-[48px] mx-auto">
      Перейти в Телеграм
    </Link>
  </section>
);

const steps = [
  {
    title: "Удобно: всё через Telegram",
    p: "Вам не нужно устанавливать отдельное приложение — просто откройте Telegram и получите путевой лист в пару кликов.",
    img: { src: "s1.png", w: 232, h: 232, c: "right-0 bottom-0" },
  },
  {
    title: "Быстро — за 1 минуту",
    p: "Весь процесс занимает не больше 60 секунд: заполнение, подтверждение и готовый документ у вас на экране.",
    img: { src: "s2.png", w: 180, h: 189, c: "right-[20px] bottom-[22px]" },
  },
  {
    title: "Законно — соответствует требованиям",
    p: "Наши путевые листы соответствуют всем стандартам и могут быть предъявлены при проверке.",
    img: { src: "s3.png", w: 181, h: 151, c: "right-[5px] bottom-[28px]" },
  },
  {
    title: "Экономия — без посредников и очередей",
    p: "Вы не тратите деньги на офисные услуги или время в очередях — всё автоматизировано.",
    img: { src: "s4.png", w: 176, h: 176, c: "right-[5px] top-[12px]" },
  },
];

const Steps = () => (
  <section className="mt-[79px] pb-[79px]">
    <h2 className="s-t max-w-[827px]">Всё просто, как сообщение в Telegram</h2>
    <p className="s-p max-w-[621px]">
      Путевой лист без очередей, звонков и лишних движений. Запрос —
      подтверждение — готово.
    </p>

    <div className="mt-[56px] flex flex-wrap gap-[21px]">
      {steps.map((h, i) => (
        <div
          key={i}
          className="relative h-[225px] flex-[1_1_400px] bg-(--white) p-[32px_31px] rounded-[20px]"
        >
          <div className="relative z-1 max-w-[288px]">
            <h4 className="font-bold text-[24px] text-(--black) leading-[100%]">
              {h.title}
            </h4>
            <p className="text-(--grey) text-[17px] leading-[100%] font-medium mt-[10px]">
              {h.p}
            </p>
          </div>

          <Image
            src={`/img/` + h.img.src}
            width={h.img.w}
            height={h.img.h}
            className={`absolute ` + h.img.c}
            alt=""
          />
        </div>
      ))}
    </div>

    <div className="mt-[56px] flex flex-wrap justify-center gap-[51]">
      {["10K Пользователей", "8K Водителей", "Довольных клиентов"].map(
        (t, i) => (
          <button disabled className="btn" key={i}>
            {t}
          </button>
        ),
      )}
    </div>
  </section>
);

const InfoBlock = () => (
  <section id="advice" className="pt-[57px]">
    <div className="bg-white p-[27px_22px] flex items-center gap-[15px] rounded-[20px]">
      <div className="max-w-[442px]">
        <h3 className="text-(--black) text-[52px] font-bold leading-[100%]">
          Удобно, безопасно и без лишних хлопот — всё в одном боте!
        </h3>
        <p className="text-[17px] text-(--grey) leading-[100%] font-medium mt-[10px]">
          Оформление путевого листа ещё никогда не было таким простым. Без
          визитов в офис, без бумажной волокиты, без риска. Ваши данные
          защищены, документы хранятся в Telegram и доступны в любое время.
          Работайте уверенно — мы позаботились обо всём.
        </p>
      </div>

      <Image src={"/img/i.png"} width={600} height={637} alt="" />
    </div>
  </section>
);

const net = [
  { icon: "vk.svg", href: "", w: 26, h: 26 },
  { icon: "insta.svg", href: "", w: 30, h: 30 },
  { icon: "telegram.svg", href: "", w: 28, h: 28 },
  { icon: "mail.svg", href: "", w: 30, h: 30 },
];

const Footer = () => (
  <footer className="bg-white mt-[92px] rounded-[20px] mb-[32px]">
    <div className="p-[27px_36px_21px_35px]">
      <Image src={"/svg/logo.png"} width={150} height={71.2} alt="" />

      <div className="flex items-center justify-between">
        <nav className="flex gap-[31px]">
          {nav.map((t, i) => (
            <Link
              className="text-(--black) text-[17px] font-medium transition hover:border-(--yellow) border-b border-[transparent]"
              href={t.href}
              key={i}
            >
              {t.title}
            </Link>
          ))}
        </nav>

        <div className="flex gap-[29px] items-center">
          <div className="flex items-center gap-[18px]">
            {net.map((s, i) => (
              <Link key={i} href={s.href}>
                <Image src={`/svg/` + s.icon} width={s.w} height={s.h} alt="" />
              </Link>
            ))}
          </div>

          <Link
            className="flex gap-[9px] items-center border border-[#A6A6A6] rounded-[20px] p-[11.5px_11.11px_9.5px_26.5px]"
            href={rustoreURl}
          >
            <Image src={"/svg/rustore.svg"} width={40} height={40} alt="" />
            <p className="text-[12px] text-(--black) leading-[100%] font-medium">
              Переходи в <br />
              <span className="uppercase text-[15px] font-semibold mt-[2px]">
                RuStore
              </span>
            </p>
          </Link>
        </div>
      </div>
    </div>
    <hr className="border-[#0000001A]" />
    <div className="p-[15px_20px]">
      <p className="text-center text-[13px] text-(--back)">
        © 2025 Trip Ticket LLC
      </p>
    </div>
  </footer>
);
