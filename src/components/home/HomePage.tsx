import { useEffect, useRef, type ReactNode } from "react";

import { HandwritingSvg } from "./HandwritingSvg";
import {
  CLOSING_NOTE,
  MARGIN_FOUR,
  MARGIN_ONE,
  MARGIN_THREE,
  MARGIN_TWO,
  type HwSpec,
} from "./handwriting";
import "./home.css";

type ReplayHandle = {
  restart: () => unknown;
  timeScale: (value: number) => unknown;
};

type MarginNoteSpec = {
  spec: HwSpec;
  label: string;
};

const NOTE_ONE: MarginNoteSpec = { spec: MARGIN_ONE, label: "页边手写：write a little every day." };
const NOTE_TWO: MarginNoteSpec = { spec: MARGIN_TWO, label: "页边手写：read it aloud." };
const NOTE_THREE: MarginNoteSpec = { spec: MARGIN_THREE, label: "页边手写：wait for a moment." };
const NOTE_FOUR: MarginNoteSpec = { spec: MARGIN_FOUR, label: "页边手写：one more line." };

const POSTS = [
  {
    date: "〔日期占位〕",
    title: "〔文章标题占位：关于慢下来读完一本书〕",
    excerpt:
      "〔摘要占位：用两三句话介绍这篇文章在讲什么。可以是一段读书笔记、一次散步，或者某个突然想明白的小问题。〕",
  },
  {
    date: "〔日期占位〕",
    title: "〔文章标题占位：我的案头与几件旧物〕",
    excerpt:
      "〔摘要占位：这里预留两到三行的空间。正式内容可以是物件清单、桌面改造记录，或任何适合配一张小插图的短文。〕",
  },
  {
    date: "〔日期占位〕",
    title: "〔文章标题占位：写给未来某一页的批注〕",
    excerpt:
      "〔摘要占位：第三篇示例文章。三篇的标题长度可以不同，版式会按两行标题预留空间，不会挤压摘要和日期。〕",
  },
];

const SHELF_ITEMS = [
  {
    status: "在读 · 占位",
    title: "〔书名占位〕",
    author: "〔作者占位〕",
    note: "〔一句话书评占位：为什么把它放在案头。〕",
  },
  {
    status: "已读 · 占位",
    title: "〔书名占位〕",
    author: "〔作者占位〕",
    note: "〔一句话书评占位：哪一页折了角。〕",
  },
  {
    status: "想读 · 占位",
    title: "〔书名占位〕",
    author: "〔作者占位〕",
    note: "〔一句话书评占位：准备在哪个下午翻开。〕",
  },
];

/** A paragraph (or quote) with its handwritten margin note tied to it. */
function Annotated({ note, children }: { note: MarginNoteSpec; children: ReactNode }) {
  return (
    <div className="annotated" data-note>
      {children}
      <div className="margin-hand">
        <HandwritingSvg spec={note.spec} variant="note" label={note.label} pen={false} />
      </div>
    </div>
  );
}

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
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
        const closingStatus = activeRoot.querySelector<HTMLElement>("[data-closing-status]");
        const replayButton = activeRoot.querySelector<HTMLButtonElement>("[data-replay]");
        const noteWrappers = Array.from(activeRoot.querySelectorAll<HTMLElement>("[data-note]"));
        const closingRoot = activeRoot.querySelector<SVGSVGElement>(
          '[data-hw-root="closing-note"]',
        );
        const allHwRoots = Array.from(activeRoot.querySelectorAll<SVGSVGElement>("[data-hw-root]"));

        if (reducedMotion) {
          for (const svg of allHwRoots) {
            const strokes = Array.from(svg.querySelectorAll<SVGPathElement>("[data-hw-stroke]"));
            gsap.set(strokes, { drawSVG: "100%" });
            const pen = svg.querySelector<SVGGElement>("[data-hw-pen]");
            const last = strokes.at(-1);
            if (pen && last) {
              gsap.set(pen, {
                x: Number(last.dataset["sx"] ?? 0),
                y: Number(last.dataset["sy"] ?? 0),
                autoAlpha: 1,
              });
            }
          }
          if (closingStatus) closingStatus.textContent = "已完整显示（减少动态效果）";
          if (replayButton) replayButton.hidden = true;
          activeRoot.classList.add("hw-ready");
          return;
        }

        type TimelineOptions = {
          /** Handwriting speed in SVG units per second. */
          speed: number;
          minDraw: number;
          maxDraw: number;
          /** Quiet pause between strokes. */
          gap: number;
          hopSpeed?: number;
          minHop?: number;
          maxHop?: number;
        };

        /**
         * Reveals one stroke at a time with DrawSVGPlugin. When the SVG carries
         * a quill, MotionPathPlugin also carries it along the same path, and
         * between strokes the quill follows a hidden arc (pen-up hop) to the
         * next stroke's start so the tip never leaves the current stroke.
         */
        const buildWritingTimeline = (svg: SVGSVGElement, options: TimelineOptions) => {
          const strokes = Array.from(svg.querySelectorAll<SVGPathElement>("[data-hw-stroke]"));
          const hops = Array.from(svg.querySelectorAll<SVGPathElement>("[data-hw-hop]"));
          const pen = svg.querySelector<SVGGElement>("[data-hw-pen]");
          const first = strokes[0];
          if (!first) return null;

          gsap.set(strokes, { drawSVG: "0%" });
          if (pen) {
            gsap.set(pen, {
              x: Number(first.dataset["sx"] ?? 0),
              y: Number(first.dataset["sy"] ?? 0),
              rotation: 0,
              transformOrigin: "0px 0px",
              autoAlpha: 1,
            });
          }

          const tl = gsap.timeline({ paused: true, defaults: { ease: "none" } });
          let time = 0;

          strokes.forEach((stroke, index) => {
            const length = Number(stroke.dataset["len"] ?? 0);
            const drawDuration = Math.min(
              options.maxDraw,
              Math.max(options.minDraw, length / options.speed),
            );

            tl.to(stroke, { drawSVG: "100%", duration: drawDuration, ease: "none" }, time);
            if (pen) {
              tl.to(pen, { motionPath: { path: stroke }, duration: drawDuration }, time);
            }
            time += drawDuration + options.gap;

            if (pen && index < strokes.length - 1) {
              const hop = hops[index];
              if (!hop) return;
              const distance = Number(hop.dataset["dist"] ?? 0);
              const hopDuration = Math.min(
                options.maxHop ?? 0.2,
                Math.max(options.minHop ?? 0.08, distance / (options.hopSpeed ?? 700)),
              );
              tl.to(
                pen,
                { motionPath: { path: hop }, duration: hopDuration, ease: "power1.inOut" },
                time,
              );
              tl.to(pen, { rotation: 3, duration: hopDuration / 2, ease: "sine.out" }, time);
              tl.to(
                pen,
                { rotation: 0, duration: hopDuration / 2, ease: "sine.in" },
                time + hopDuration / 2,
              );
              time += hopDuration + options.gap * 0.5;
            }
          });

          return tl;
        };

        // Margin notes: each one is scrubbed by scroll, so it is written
        // downwards slowly while its paragraph passes through the viewport,
        // and quietly unwinds when the reader scrolls back up.
        const noteOptions: TimelineOptions = {
          speed: 140,
          minDraw: 0.18,
          maxDraw: 1.05,
          gap: 0.08,
        };
        for (const wrapper of noteWrappers) {
          const svg = wrapper.querySelector<SVGSVGElement>("[data-hw-root]");
          if (!svg) continue;
          const tl = buildWritingTimeline(svg, noteOptions);
          if (!tl) continue;
          ScrollTrigger.create({
            trigger: wrapper,
            start: "top 84%",
            end: "bottom 58%",
            scrub: 0.9,
            animation: tl,
            invalidateOnRefresh: true,
          });
        }

        // Foot of the page: the tiny quill writes its two short lines once
        // when the reader reaches the bottom. Scrolling back rewinds softly.
        if (closingRoot) {
          const closingTl = buildWritingTimeline(closingRoot, {
            speed: 1300,
            minDraw: 0.04,
            maxDraw: 0.2,
            gap: 0.015,
            hopSpeed: 2400,
            minHop: 0.025,
            maxHop: 0.075,
          });

          if (closingTl) {
            closingTlRef.current = closingTl;
            const setStatus = (text: string) => {
              if (closingStatus) closingStatus.textContent = text;
            };
            setStatus("等待翻到页底");
            if (replayButton) replayButton.hidden = false;

            closingTl.eventCallback("onComplete", () => setStatus("写完了"));
            closingTl.eventCallback("onReverseComplete", () => setStatus("等待翻到页底"));
            ScrollTrigger.create({
              trigger: closingRoot,
              start: "top 92%",
              onEnter: () => {
                if (closingTl.progress() === 1) return;
                setStatus("羽毛笔正在写…");
                closingTl.timeScale(1).play();
              },
              onLeaveBack: () => {
                setStatus("等待翻到页底");
                closingTl.timeScale(2.4).reverse();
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
    const status = rootRef.current?.querySelector<HTMLElement>("[data-closing-status]");
    if (status) status.textContent = "羽毛笔正在写…";
    tl.timeScale(1);
    tl.restart();
  };

  return (
    <div className="home" id="top" ref={rootRef}>
      <a className="skip-link" href="#main-content">
        跳到正文
      </a>

      <header className="site-head">
        <div className="page site-head__inner">
          <a className="brand" href="#top" aria-label="回到页首">
            <span className="brand__name">〔站点名称占位〕</span>
            <span className="brand__sub">EX LIBRIS · 示例首页</span>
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

      <main id="main-content" className="page">
        <section className="hero">
          <p className="eyebrow">
            <span className="eyebrow__vol">VOL. I</span>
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
            <a className="text-link" href="#frontispiece">
              翻开卷首
            </a>
            <a className="text-link" href="#notes">
              先看示例札记
            </a>
          </div>
          <p className="hero__notice">
            本页所有文字、文章与书架条目均为占位示例；正式内容待首页确认后替换。
          </p>
        </section>

        <section className="chapter" id="frontispiece">
          <header className="chapter__head">
            <span className="chapter__no">01</span>
            <div className="chapter__titles">
              <p className="kicker">FRONTISPIECE</p>
              <h2>
                卷首语 <span className="chapter__sub">〔章节标题占位〕</span>
              </h2>
            </div>
          </header>

          <div className="prose">
            <Annotated note={NOTE_ONE}>
              <p className="prose__lead">
                〔这里是卷首语正文占位。想象一盏台灯、一张旧书桌和一本翻到一半的书：这个网站想留下的，就是那种慢下来的阅读手感。正式发布前，这一段会被替换成你自己的开场白。〕
              </p>
            </Annotated>
            <Annotated note={NOTE_TWO}>
              <p>
                〔第二段正文占位：可以写你为什么开始记录、这里会放哪些文章，以及你希望多久更新一次。段落长度、语气和标点都可以在拿到正式文案后调整，版式会保持现在的行宽与节奏。〕
              </p>
            </Annotated>

            <Annotated note={NOTE_THREE}>
              <blockquote className="pullquote">
                <p>〔引文占位：一句你愿意反复读的话。〕</p>
                <cite>—— 〔出处占位〕</cite>
              </blockquote>
            </Annotated>

            <Annotated note={NOTE_FOUR}>
              <p>
                〔第三段正文占位：用一小段话收住这一节，顺便把读者带到下面的示例札记。右侧的边注会随着页面下滑一笔一笔写出，向上回翻时会沿原路倒退。〕
              </p>
            </Annotated>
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
          </header>

          <p className="section-intro">
            〔栏目说明占位：这里将放三篇示例文章。目前标题、日期与摘要都是占位文字，用来确认列表的排版与阅读密度。〕
          </p>

          <div className="post-list">
            {POSTS.map((post) => (
              <article className="post-item" key={post.title}>
                <h3 className="post-item__title">{post.title}</h3>
                <p className="post-item__meta">
                  <time>{post.date}</time>
                </p>
                <p className="post-item__excerpt">{post.excerpt}</p>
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
          </header>

          <p className="section-intro">
            〔书架说明占位：书名、作者与状态都是占位内容，正式条目待补充。〕
          </p>

          <div className="shelf-list">
            {SHELF_ITEMS.map((item, index) => (
              <article className="shelf-item" key={`${item.status}-${index}`}>
                <div className="shelf-item__head">
                  <h3>{item.title}</h3>
                  <span className="shelf-item__status">{item.status}</span>
                </div>
                <p className="shelf-item__author">{item.author}</p>
                <p className="shelf-item__note">{item.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="closing" id="closing">
          <p className="eyebrow">
            <span className="eyebrow__vol">COLOPHON</span>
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
                <p>滑到页底后，羽毛笔会自己写完页底这两句手写小字，也可以点“重新书写”再看一次。</p>
              </div>
            </li>
          </ul>
        </section>
      </main>

      <footer className="site-foot">
        <div className="page site-foot__inner">
          <div className="site-foot__brand">
            <p className="site-foot__name">Ex Libris · 〔站点名称占位〕</p>
            <p>〔页脚一句话占位：版权、署名或一句喜欢的短句。〕</p>
          </div>
          <div className="site-foot__meta">
            <p>示例首页 · 全部文字与条目均为占位内容</p>
            <p>排版字体：系统字体（San Francisco / 苹方） · 手写：EMS Allure 单线 SVG 路径</p>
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

      <div className="endmark" id="endmark">
        <div className="page endmark__inner">
          <div className="endmark__stage">
            <HandwritingSvg
              spec={CLOSING_NOTE}
              variant="closing"
              label="页底手写小字：A little ink. A little wonder."
            />
          </div>
          <div className="endmark__foot">
            <span className="endmark__status" data-closing-status aria-live="polite">
              完整手写示例
            </span>
            <button type="button" className="text-button" data-replay onClick={handleReplay} hidden>
              重新书写
            </button>
          </div>
        </div>
      </div>

      <noscript
        dangerouslySetInnerHTML={{
          __html: "<style>.home .hw-svg{opacity:1 !important}</style>",
        }}
      />
    </div>
  );
}
