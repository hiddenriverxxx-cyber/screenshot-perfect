import { useEffect, useRef } from "react";

import { BookplateHero } from "./BookplateHero";
import { HandwritingSvg } from "./HandwritingSvg";
import { CLOSING_NOTE, MARGIN_STRIP, MARGIN_WIDE } from "./handwriting";
import { Fleuron, HeaderMark, ShelfVignette, WaxSeal } from "./Ornaments";
import "./home.css";

type ReplayHandle = {
  restart: () => unknown;
  timeScale: (value: number) => unknown;
};

const SHELF_ITEMS = [
  {
    kind: "candle" as const,
    no: "01",
    status: "在读 · 占位",
    title: "〔书名占位〕",
    author: "〔作者占位〕",
    note: "〔一句话书评占位：为什么把它放在案头。〕",
  },
  {
    kind: "inkwell" as const,
    no: "02",
    status: "已读 · 占位",
    title: "〔书名占位〕",
    author: "〔作者占位〕",
    note: "〔一句话书评占位：哪一页折了角。〕",
  },
  {
    kind: "tea" as const,
    no: "03",
    status: "想读 · 占位",
    title: "〔书名占位〕",
    author: "〔作者占位〕",
    note: "〔一句话书评占位：准备在哪个下午翻开。〕",
  },
];

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const closingRef = useRef<HTMLElement>(null);
  const closingTlRef = useRef<ReplayHandle | null>(null);
  const base = import.meta.env.BASE_URL;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    const boot = async () => {
      const [gsapModule, scrollModule, drawModule, motionModule] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
        import("gsap/DrawSVGPlugin"),
        import("gsap/MotionPathPlugin"),
      ]);
      if (cancelled || !rootRef.current) return;

      const { gsap } = gsapModule;
      const { ScrollTrigger } = scrollModule;
      const { DrawSVGPlugin } = drawModule;
      const { MotionPathPlugin } = motionModule;
      gsap.registerPlugin(ScrollTrigger, DrawSVGPlugin, MotionPathPlugin);

      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const activeRoot = rootRef.current;

      ctx = gsap.context(() => {
        const progressLabel = activeRoot.querySelector<HTMLElement>("[data-progress-label]");
        const progressBar = activeRoot.querySelector<HTMLElement>("[data-progress-bar]");
        const closingStatus = activeRoot.querySelector<HTMLElement>("[data-closing-status]");
        const replayButton = activeRoot.querySelector<HTMLButtonElement>("[data-replay]");
        const allHwRoots = Array.from(activeRoot.querySelectorAll<SVGSVGElement>("[data-hw-root]"));

        const updateProgress = (value: number) => {
          const clamped = Math.min(1, Math.max(0, value));
          if (progressLabel) progressLabel.textContent = `${Math.round(clamped * 100)}%`;
          if (progressBar) progressBar.style.transform = `scaleX(${clamped})`;
        };

        if (reducedMotion) {
          for (const svg of allHwRoots) {
            gsap.set(svg.querySelectorAll("[data-hw-stroke]"), { drawSVG: "100%" });
            gsap.set(svg.querySelector("[data-hw-pen]"), { autoAlpha: 0 });
          }
          updateProgress(1);
          if (closingStatus) closingStatus.textContent = "已完整显示（减少动态效果）";
          if (replayButton) replayButton.hidden = true;
          activeRoot.classList.add("hw-ready");
          return;
        }

        type TimelineOptions = {
          speed: number;
          minDraw: number;
          maxDraw: number;
          hopSpeed: number;
          minHop: number;
          maxHop: number;
        };

        /**
         * One stroke at a time: DrawSVGPlugin reveals the stroke while
         * MotionPathPlugin carries the quill along that exact same path.
         * Between strokes the quill follows a hidden arc (pen-up hop) to the
         * next stroke's start, so the tip never leaves the current stroke.
         */
        const buildWritingTimeline = (svg: SVGSVGElement, options: TimelineOptions) => {
          const strokes = Array.from(svg.querySelectorAll<SVGPathElement>("[data-hw-stroke]"));
          const hops = Array.from(svg.querySelectorAll<SVGPathElement>("[data-hw-hop]"));
          const pen = svg.querySelector<SVGGElement>("[data-hw-pen]");
          const first = strokes[0];
          if (!pen || !first) return null;

          const startX = Number(first.dataset["sx"] ?? 0);
          const startY = Number(first.dataset["sy"] ?? 0);

          gsap.set(strokes, { drawSVG: "0%" });
          gsap.set(pen, {
            x: startX,
            y: startY,
            rotation: 0,
            transformOrigin: "0px 0px",
            autoAlpha: 1,
          });

          const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
          let time = 0;

          strokes.forEach((stroke, index) => {
            const length = Number(stroke.dataset["len"] ?? 0);
            const drawDuration = Math.min(
              options.maxDraw,
              Math.max(options.minDraw, length / options.speed),
            );

            tl.to(stroke, { drawSVG: "100%", duration: drawDuration }, time);
            tl.to(pen, { motionPath: { path: stroke }, duration: drawDuration }, time);
            time += drawDuration;

            const hop = hops[index];
            if (hop && index < strokes.length - 1) {
              const distance = Number(hop.dataset["dist"] ?? 0);
              const hopDuration = Math.min(
                options.maxHop,
                Math.max(options.minHop, distance / options.hopSpeed),
              );
              tl.to(
                pen,
                { motionPath: { path: hop }, duration: hopDuration, ease: "power1.inOut" },
                time,
              );
              tl.to(pen, { rotation: 4, duration: hopDuration / 2, ease: "sine.out" }, time);
              tl.to(
                pen,
                { rotation: 0, duration: hopDuration / 2, ease: "sine.in" },
                time + hopDuration / 2,
              );
              time += hopDuration;
            }
          });

          return tl;
        };

        const marginOptions: TimelineOptions = {
          speed: 140,
          minDraw: 0.14,
          maxDraw: 1.5,
          hopSpeed: 380,
          minHop: 0.18,
          maxHop: 0.42,
        };

        const marginWide = activeRoot.querySelector<SVGSVGElement>('[data-hw-root="margin-wide"]');
        const marginStrip = activeRoot.querySelector<SVGSVGElement>(
          '[data-hw-root="margin-strip"]',
        );
        const marginWideTl = marginWide ? buildWritingTimeline(marginWide, marginOptions) : null;
        const marginStripTl = marginStrip ? buildWritingTimeline(marginStrip, marginOptions) : null;

        const main = activeRoot.querySelector<HTMLElement>("#main");
        if (main) {
          const common = {
            trigger: main,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.65,
            invalidateOnRefresh: true,
          };
          if (marginWideTl) {
            const trigger = ScrollTrigger.create({
              ...common,
              animation: marginWideTl,
              onUpdate: (self) => updateProgress(self.progress),
            });
            updateProgress(trigger.progress);
          }
          if (marginStripTl) {
            const trigger = ScrollTrigger.create({
              ...common,
              animation: marginStripTl,
            });
            if (!marginWideTl) updateProgress(trigger.progress);
          }
        }

        const closingRoot = activeRoot.querySelector<SVGSVGElement>(
          '[data-hw-root="closing-note"]',
        );
        if (closingRoot) {
          const closingTl = buildWritingTimeline(closingRoot, {
            speed: 900,
            minDraw: 0.06,
            maxDraw: 0.3,
            hopSpeed: 1000,
            minHop: 0.08,
            maxHop: 0.18,
          });

          if (closingTl) {
            closingTlRef.current = closingTl;
            closingTl.eventCallback("onComplete", () => {
              if (closingStatus) closingStatus.textContent = "两句已写完 · 示例边注";
            });
            closingTl.eventCallback("onReverseComplete", () => {
              if (closingStatus) closingStatus.textContent = "等待翻到页底";
            });
            if (closingStatus) closingStatus.textContent = "等待翻到页底";
            if (replayButton) replayButton.hidden = false;

            let writingActive = false;
            ScrollTrigger.create({
              trigger: activeRoot,
              start: "top top",
              end: "bottom bottom",
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                // Start the two sentences once the reader reaches the bottom;
                // scrolling back up rewinds them stroke by stroke.
                const nearBottom = self.progress >= 0.955;
                if (nearBottom === writingActive) return;
                writingActive = nearBottom;
                if (nearBottom) {
                  if (closingStatus && closingTl.progress() < 1) {
                    closingStatus.textContent = "羽毛笔正在书写…";
                  }
                  closingTl.timeScale(1).play();
                } else {
                  if (closingTl.progress() > 0 && closingTl.progress() < 1 && closingStatus) {
                    closingStatus.textContent = "向上回翻 · 书写倒退";
                  }
                  closingTl.timeScale(2.2).reverse();
                }
              },
            });
          }
        }

        activeRoot.classList.add("hw-ready");
        ScrollTrigger.refresh();
      }, activeRoot);
    };

    void boot();

    return () => {
      cancelled = true;
      closingTlRef.current = null;
      ctx?.revert();
      root.classList.remove("hw-ready");
    };
  }, []);

  const handleReplay = () => {
    const tl = closingTlRef.current;
    if (!tl) return;
    tl.timeScale(1);
    tl.restart();
  };

  return (
    <div className="home" ref={rootRef}>
      <a className="skip-link" href="#main-content">
        跳到正文
      </a>

      <header className="site-head">
        <div className="site-head__inner">
          <a className="brand" href="#top" aria-label="回到页首">
            <HeaderMark />
            <span className="brand__text">
              <span className="brand__name">〔站点名称占位〕</span>
              <span className="brand__sub">EX LIBRIS · 示例首页</span>
            </span>
          </a>
          <nav className="site-nav" aria-label="首页目录">
            <a href="#frontispiece">卷首</a>
            <a href="#notes">札记</a>
            <a href="#shelf">书架</a>
            <a href="#closing">尾页</a>
          </nav>
          <span className="head-badge">占位示例 · 非正式内容</span>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="top">
          <div className="hero__copy">
            <p className="eyebrow">
              <span className="eyebrow__vol">VOL. I</span>
              <span className="eyebrow__sep" aria-hidden="true" />
              私人阅读手帖 · 示例首页
            </p>
            <h1 className="hero__title">
              <span className="hero__title-main">Ex Libris</span>
              <span className="hero__title-cn">〔站点主标题占位〕</span>
            </h1>
            <p className="hero__lead">
              〔这里是一句自我介绍占位：用两三行写下这个网站收藏什么、记录什么，以及你希望读者带走什么。正式文案待补充。〕
            </p>
            <dl className="hero__meta">
              <div>
                <dt>主人</dt>
                <dd>〔姓名占位〕</dd>
              </div>
              <div>
                <dt>书桌</dt>
                <dd>〔城市占位〕</dd>
              </div>
              <div>
                <dt>卷次</dt>
                <dd>〔年份 / 期号占位〕</dd>
              </div>
            </dl>
            <div className="hero__actions">
              <a className="btn btn--primary" href="#frontispiece">
                翻开卷首
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path
                    d="M 10 3 L 10 16 M 5 11.5 L 10 16.5 L 15 11.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
              <a className="btn btn--ghost" href="#notes">
                先看示例札记
              </a>
            </div>
            <p className="hero__notice">
              <span className="hero__notice-dot" aria-hidden="true" />
              本页所有文字、文章与书架条目均为占位示例；正式内容待首页确认后替换。
            </p>
          </div>

          <figure className="hero__plate">
            <div className="hero__plate-glow" aria-hidden="true" />
            <BookplateHero />
            <figcaption>
              <span>藏书票 · PLATE No. 01</span>
              <span>原创矢量插图 / 示例</span>
            </figcaption>
          </figure>
        </section>

        <div className="ornament-row" aria-hidden="true">
          <Fleuron />
        </div>

        <div className="book-layout" id="main">
          <div className="book-main">
            <section className="chapter" id="frontispiece">
              <header className="chapter__head">
                <span className="chapter__no">01</span>
                <div className="chapter__titles">
                  <p className="kicker">FRONTISPIECE</p>
                  <h2>
                    卷首语 <span className="chapter__sub">〔章节标题占位〕</span>
                  </h2>
                </div>
                <span className="chapter__mark" aria-hidden="true">
                  ❦
                </span>
              </header>

              <div className="prose">
                <p className="prose__lead">
                  <span className="dropcap">示</span>
                  〔这里是卷首语正文占位。想象一盏台灯、一张旧书桌和一本翻到一半的书：这个网站想留下的，就是那种慢下来的阅读手感。正式发布前，这一段会被替换成你自己的开场白。〕
                </p>
                <p>
                  〔第二段正文占位：可以写你为什么开始记录、这里会放哪些文章，以及你希望多久更新一次。段落长度、语气和标点都可以在拿到正式文案后调整，版式会保持现在的行宽与节奏。〕
                </p>

                <blockquote className="pullquote">
                  <span className="pullquote__mark" aria-hidden="true">
                    “
                  </span>
                  <p>〔引文占位：一句你愿意反复读的话。〕</p>
                  <cite>—— 〔出处占位〕</cite>
                </blockquote>

                <p>
                  〔第三段正文占位：用一小段话收住这一节，顺便把读者带到下面的示例札记。右侧的边注会随着页面下滑一笔一笔写出，向上回翻时会沿原路倒退。〕
                </p>
              </div>
            </section>

            <section className="chapter" id="notes">
              <header className="chapter__head">
                <span className="chapter__no">02</span>
                <div className="chapter__titles">
                  <p className="kicker">NOTES &amp; MARGINALIA</p>
                  <h2>
                    本期札记 <span className="chapter__sub">〔栏目名占位〕</span>
                  </h2>
                </div>
                <span className="chapter__mark" aria-hidden="true">
                  ✦
                </span>
              </header>

              <p className="section-intro">
                〔栏目说明占位：这里将放三篇示例文章。目前标题、摘要与编号都是占位文字，用来确认列表的排版与阅读密度。〕
              </p>

              <div className="note-list">
                {[
                  {
                    no: "No. 01",
                    tag: "示例文章 · 占位",
                    title: "〔文章标题占位：关于慢下来读完一本书〕",
                    excerpt:
                      "〔摘要占位：用两三句话介绍这篇文章在讲什么。可以是一段读书笔记、一次散步，或者某个突然想明白的小问题。〕",
                    meta: "〔日期占位〕 · 〔阅读时长占位〕",
                  },
                  {
                    no: "No. 02",
                    tag: "示例文章 · 占位",
                    title: "〔文章标题占位：我的案头与几件旧物〕",
                    excerpt:
                      "〔摘要占位：这里预留两到三行的空间。正式内容可以是物件清单、桌面改造记录，或任何适合配一张小插图的短文。〕",
                    meta: "〔日期占位〕 · 〔阅读时长占位〕",
                  },
                  {
                    no: "No. 03",
                    tag: "示例文章 · 占位",
                    title: "〔文章标题占位：写给未来某一页的批注〕",
                    excerpt:
                      "〔摘要占位：第三篇示例文章。三篇的标题长度可以不同，版式会按两行标题预留空间，不会挤压摘要和日期。〕",
                    meta: "〔日期占位〕 · 〔阅读时长占位〕",
                  },
                ].map((note) => (
                  <article className="note-card" key={note.no}>
                    <div className="note-card__index" aria-hidden="true">
                      {note.no.replace("No. ", "")}
                    </div>
                    <div className="note-card__body">
                      <div className="note-card__top">
                        <span className="tag">{note.tag}</span>
                        <span className="note-card__no">{note.no}</span>
                      </div>
                      <h3>{note.title}</h3>
                      <p>{note.excerpt}</p>
                      <div className="note-card__foot">
                        <span>{note.meta}</span>
                        <span className="note-card__soon">正文待首页确认后添加</span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="chapter" id="shelf">
              <header className="chapter__head">
                <span className="chapter__no">03</span>
                <div className="chapter__titles">
                  <p className="kicker">THE SHELF</p>
                  <h2>
                    案头书架 <span className="chapter__sub">〔栏目名占位〕</span>
                  </h2>
                </div>
                <span className="chapter__mark" aria-hidden="true">
                  ❧
                </span>
              </header>

              <p className="section-intro">
                〔书架说明占位：三张小藏书票均为原创矢量插图，书名、作者与状态都是占位内容。〕
              </p>

              <div className="shelf-grid">
                {SHELF_ITEMS.map((item) => (
                  <article className="shelf-card" key={item.no}>
                    <div className="shelf-card__art">
                      <ShelfVignette kind={item.kind} />
                      <span className="shelf-card__no">{item.no}</span>
                    </div>
                    <span className="shelf-card__status">{item.status}</span>
                    <h3>{item.title}</h3>
                    <p className="shelf-card__author">{item.author}</p>
                    <p className="shelf-card__note">{item.note}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>

          <aside className="margin-note" aria-label="页边手写批注示例">
            <div className="margin-note__inner">
              <div className="margin-note__head">
                <span className="margin-note__label">边注</span>
                <span className="margin-note__latin">MARGINALIA</span>
              </div>

              <div className="margin-note__stage">
                <HandwritingSvg
                  spec={MARGIN_WIDE}
                  variant="wide"
                  label="手写边注：write a little every day."
                />
                <HandwritingSvg
                  spec={MARGIN_STRIP}
                  variant="strip"
                  label="手写边注：write a little every day."
                />
              </div>

              <div className="margin-note__progress">
                <div className="margin-note__progress-row">
                  <span>书写进度</span>
                  <strong data-progress-label>0%</strong>
                </div>
                <div className="progress-track" aria-hidden="true">
                  <span className="progress-fill" data-progress-bar />
                </div>
              </div>

              <p className="margin-note__caption">
                示例边注 · 随页面下滑逐笔写出
                <br />
                向上回翻则沿原路倒退
              </p>
            </div>
          </aside>
        </div>

        <section className="closing" id="closing" ref={closingRef}>
          <div className="closing__inner">
            <div className="closing__copy">
              <p className="eyebrow eyebrow--light">
                <span className="eyebrow__vol">COLOPHON</span>
                <span className="eyebrow__sep" aria-hidden="true" />
                尾页 · 示例
              </p>
              <h2 className="closing__title">〔结尾标题占位〕</h2>
              <p className="closing__lead">
                〔结尾说明占位：写一句收束全页的话，或者放一句喜欢的短句。正式内容确认后，这里会替换成你的文字。〕
              </p>

              <ul className="closing__facts">
                <li>
                  <span>01</span>
                  <div>
                    <strong>逐笔书写</strong>
                    <p>边注按 EMS Allure 的原始笔画顺序依次画出，羽毛笔尖贴着当前笔画移动。</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <strong>可逆回放</strong>
                    <p>向下滚动写出，向上滚动沿原路退回；笔画之间以平滑弧线跳到下一笔起点。</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <strong>页底自动落笔</strong>
                    <p>
                      滑到页底后，羽毛笔会自己写完右侧这两句示例边注，也可以点“重新书写”再看一次。
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="closing__card-wrap">
              <div className="writing-paper">
                <span
                  className="writing-paper__corner writing-paper__corner--tl"
                  aria-hidden="true"
                />
                <span
                  className="writing-paper__corner writing-paper__corner--tr"
                  aria-hidden="true"
                />
                <span
                  className="writing-paper__corner writing-paper__corner--bl"
                  aria-hidden="true"
                />
                <span
                  className="writing-paper__corner writing-paper__corner--br"
                  aria-hidden="true"
                />
                <div className="writing-paper__head">
                  <span>EX LIBRIS · 尾注</span>
                  <span>示例边注 · 自动书写</span>
                </div>

                <div className="writing-paper__stage">
                  <HandwritingSvg
                    spec={CLOSING_NOTE}
                    variant="closing"
                    label="页底手写边注：A little ink. A little wonder."
                  />
                </div>

                <div className="writing-paper__foot">
                  <span className="writing-paper__status" data-closing-status aria-live="polite">
                    完整手写示例
                  </span>
                  <button
                    type="button"
                    className="replay"
                    data-replay
                    onClick={handleReplay}
                    hidden
                  >
                    <svg viewBox="0 0 20 20" aria-hidden="true">
                      <path
                        d="M 4.5 8.2 A 6 6 0 1 1 5.6 13.8 M 4.5 3.8 L 4.5 8.2 L 8.9 8.2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    重新书写
                  </button>
                </div>

                <WaxSeal className="writing-paper__seal" />
              </div>
              <p className="closing__caption">
                滑到页底后，羽毛笔会自动写下这两句示例边注；向上回翻时会慢慢退回。
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-foot">
        <div className="site-foot__inner">
          <div className="site-foot__brand">
            <p className="site-foot__name">Ex Libris · 〔站点名称占位〕</p>
            <p>〔页脚一句话占位：版权、署名或一句喜欢的短句。〕</p>
          </div>
          <div className="site-foot__meta">
            <p>示例首页 · 全部文字与条目均为占位内容</p>
            <p>排版字体：Abril Fatface / EB Garamond / PT Sans · 手写：EMS Allure 单线 SVG 路径</p>
            <p>
              <a href={`${base}licenses/EMS-Allure-Credits.txt`} target="_blank" rel="noreferrer">
                EMS Allure 字体许可声明
              </a>
              <span aria-hidden="true"> · </span>
              <a href={`${base}licenses/EMS-Allure-OFL.txt`} target="_blank" rel="noreferrer">
                SIL OFL 1.1 全文
              </a>
            </p>
          </div>
        </div>
      </footer>

      <noscript
        dangerouslySetInnerHTML={{
          __html: "<style>.home .hw-svg{opacity:1 !important}</style>",
        }}
      />
    </div>
  );
}
