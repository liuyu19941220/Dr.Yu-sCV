/* eslint-disable @next/next/no-img-element */

const aboutCards = [
  {
    title: "临床风格",
    body: "以解剖层次、剂量控制和组合方案为基础，先看面部条件，再决定是否需要改变。",
  },
  {
    title: "沟通方式",
    body: "清楚说明适合做什么、没必要做什么，以及哪些项目更适合分阶段完成。",
  },
  {
    title: "持续学习",
    body: "长期阅读国内外文献与指南，把更新的医学认知转化为更稳妥的临床判断。",
  },
];

const expertiseCards = [
  {
    title: "面部注射设计",
    items: [
      "熟练掌握多种材料的面部注射应用",
      "根据面部美学进行个性化方案设计",
      "兼顾轮廓、衔接与整体气质表达",
    ],
  },
  {
    title: "技术与方法",
    items: [
      "“魅影减龄”四段式卧蚕注射法发明人",
      "“童颜五区提升”发明人",
      "口周 3D 抗衰注射理念提出者",
    ],
  },
  {
    title: "资质与认证",
    items: [
      "整形外科主治医师",
      "多家厂商认证医生",
      "中国整形美容协会等多个协会会员",
    ],
  },
];

const journeySteps = [
  {
    period: "2018.09 - 2021.06",
    body: "安徽医科大学整形外科硕士研究生，本硕连读毕业。",
  },
  {
    period: "2021.09 - 2022.01",
    body: "江苏省南通市第一人民医院整形外科，开展整形手术及微整注射相关工作。",
  },
  {
    period: "2022.02 - 2024.10",
    body: "江苏淮安千羽医疗美容医院医疗美容科，持续深耕再生与玻尿酸等注射项目。",
  },
  {
    period: "2024.10 - 至今",
    body: "合肥壹加壹医疗美容医院注射科院长，兼任东方高定美学团队明星技术院长。",
  },
];

const metrics = [
  { value: "8年", label: "医学美容经验" },
  { value: "硕士", label: "整形外科专业背景" },
  { value: "多项", label: "技术方法与理念创新" },
];

const quickLinks = ["自然微调", "面部评估", "注射设计", "长期效果管理"];

export default function Home() {
  return (
    <>
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="brand" href="#top">
            刘誉医生
          </a>
          <nav className="nav" aria-label="Primary">
            <a href="#about">个人理念</a>
            <a href="#expertise">专业专长</a>
            <a href="#journey">职业经历</a>
            <a href="#contact">联系我</a>
          </nav>
        </div>
      </header>

      <main className="page" id="top">
        <section className="hero">
          <div className="wrap hero-shell">
            <div className="hero-copy reveal">
              <span className="hero-kicker">注射美容 · 整形外科</span>
              <h1 className="hero-title">更自然的改变，从更严谨的判断开始。</h1>
              <p className="hero-subtitle">
                刘誉，整形外科硕士、整形外科主治医师，现任合肥壹加壹医疗美容医院注射科院长、
                东方高定美学团队明星技术院长。专注再生材料、玻尿酸等面部微整注射，强调个性化设计、
                长期效果管理与自然审美表达。
              </p>
              <div className="hero-actions">
                <a className="button primary" href="#contact">
                  预约咨询
                </a>
                <a className="button secondary" href="#expertise">
                  查看专长
                </a>
              </div>
              <div className="hero-pills" aria-label="Core focus">
                {quickLinks.map((item) => (
                  <span key={item} className="pill muted">
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="hero-stage">
              <article className="stage-panel stage-copy reveal delay-1">
                <span className="section-tag">Profile</span>
                <h2>把医学判断放在审美表达之前。</h2>
                <p>
                  诊疗重点不在于让变化变得明显，而在于通过更克制的剂量、更准确的结构理解和更完整的沟通，
                  让面部状态在自然范围内提升。
                </p>
                <div className="metric-grid" aria-label="Doctor highlights">
                  {metrics.map((metric) => (
                    <div key={metric.label} className="metric-card">
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
              </article>

              <aside className="stage-panel stage-portrait reveal delay-2" aria-label="Doctor portrait">
                <img
                  className="portrait-photo"
                  src="/doctor-portrait.png"
                  alt="刘誉医生形象照，身着白大褂"
                />
                <div className="floating-note">
                  <span className="section-tag">Doctor Portrait</span>
                  <p>清爽、克制、精准的医生形象，对应同样克制的临床审美判断。</p>
                </div>
              </aside>
            </div>
          </div>
        </section>

        <section className="section section-muted" id="about">
          <div className="wrap">
            <div className="section-intro reveal">
              <span className="section-tag">理念</span>
              <h2>审美不是制造痕迹，而是保留个人气质后的精准提升。</h2>
              <p>
                我坚持“自然微调”的注射理念，不过度追逐流行模板，更关注面部结构、比例关系、沟通充分度与分阶段治疗逻辑。
                目标不是让改变被一眼看见，而是让状态、轮廓和气质更协调。
              </p>
            </div>

            <div className="card-grid">
              {aboutCards.map((card, index) => (
                <article key={card.title} className={`info-card reveal delay-${index + 1}`}>
                  <span className="card-index">0{index + 1}</span>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="expertise">
          <div className="wrap">
            <div className="section-intro reveal">
              <span className="section-tag">专业专长</span>
              <h2>围绕注射设计、结构理解与长期效果管理建立完整方案。</h2>
              <p>
                目前重点聚焦再生材料、玻尿酸等材料的面部微整注射，并结合整形外科训练做更完整的面部评估与方案设计。
              </p>
            </div>

            <div className="feature-band reveal delay-1">
              <div>
                <span className="section-tag">Approach</span>
                <h3>自然、准确、可持续。</h3>
              </div>
              <p>
                从初诊沟通到材料选择，再到分阶段调整，方案设计强调可解释性和长期协调度，而不是一次性堆叠变化。
              </p>
            </div>

            <div className="card-grid expertise-grid">
              {expertiseCards.map((card, index) => (
                <article key={card.title} className={`info-card reveal delay-${index + 1}`}>
                  <h3>{card.title}</h3>
                  <ul className="feature-list">
                    {card.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <div className="statement reveal">
              <span className="section-tag on-dark">行医理念</span>
              <p>“医学上的严谨和审美上的克制，应当同时体现在每一次注射决策里。”</p>
            </div>
          </div>
        </section>

        <section className="section section-muted" id="journey">
          <div className="wrap">
            <div className="section-intro reveal">
              <span className="section-tag">职业经历</span>
              <h2>从整形外科训练到注射美容实践，路径始终围绕结构与判断。</h2>
              <p>
                从三甲医院整形外科训练到医疗美容临床与团队管理，职业路径始终围绕整形外科基础与注射美容实践展开。
              </p>
            </div>

            <div className="timeline">
              {journeySteps.map((step, index) => (
                <article key={step.period} className={`timeline-item reveal delay-${index + 1}`}>
                  <span className="timeline-period">{step.period}</span>
                  <p>{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="contact">
          <div className="wrap">
            <div className="contact-panel reveal">
              <div>
                <span className="section-tag">联系我</span>
                <h2>欢迎沟通面部评估、注射方案设计与学术合作。</h2>
                <p>常驻安徽合肥，擅长英语交流。可用于预约咨询、专业合作和学术联系。</p>
              </div>
              <div className="contact-actions">
                <a className="pill" href="mailto:liuyu.med@gmail.com">
                  邮箱: liuyu.med@gmail.com
                </a>
                <a className="pill" href="tel:+8617730211994">
                  电话: 17730211994
                </a>
                <span className="pill">现居: 安徽合肥市</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <span>刘誉医生个人履历页</span>
          <span>可继续扩展执业机构、案例方向、学术成果或社媒入口</span>
        </div>
      </footer>
    </>
  );
}
