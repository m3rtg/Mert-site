<script>
  import { lang } from '$lib/stores';
</script>

<div class="resume-page">

  <div class="page-header">
    <div class="section-label">{#if $lang === "tr"}— Özgeçmiş{:else}— Resume{/if}</div>
    <h1>{#if $lang === "tr"}Özgeçmişim{:else}My Resume{/if}</h1>
    <p class="header-sub">
      {#if $lang === "tr"}
        PDF formatında özgeçmişimi indirmek için aşağıdaki butona tıklayabilirsiniz.
      {:else}
        Click the button below to download my resume in PDF format.
      {/if}
    </p>
    <a
      href={$lang === "tr" ? "/resume-tr.pdf" : "/resume-en.pdf"}
      download={$lang === "tr" ? "Mert_Gorgulu_Ozgecmis.pdf" : "Mert_Gorgulu_Resume.pdf"}
      target="_blank"
      rel="noreferrer"
      class="btn-download"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
      {#if $lang === "tr"}PDF İndir{:else}Download PDF{/if}
    </a>
  </div>

  <div class="resume-content">
    
    <section class="cv-section">
      <h2>{#if $lang === "tr"}Eğitim{:else}Education{/if}</h2>
      <div class="cv-item">
        <div class="cv-meta">
          <span class="cv-date">2022 — {#if $lang === "tr"}Devam Ediyor{:else}Present{/if}</span>
          <span class="cv-place">Manisa Celal Bayar {#if $lang === "tr"}Üniversitesi{:else}University{/if}</span>
        </div>
        <div class="cv-details">
          <h3>{#if $lang === "tr"}Mekatronik Mühendisliği{:else}Mechatronics Engineering{/if}</h3>
          <p>{#if $lang === "tr"}Lisans Eğitimi{:else}Bachelor's Degree{/if}</p>
        </div>
      </div>
    </section>

    <section class="cv-section">
      <h2>{#if $lang === "tr"}Projeler{:else}Projects{/if}</h2>

      <div class="cv-item">
        <div class="cv-meta">
          <span class="cv-date">2026 — {#if $lang === "tr"}Devam Ediyor{:else}Present{/if}</span>
          <span class="cv-place">{#if $lang === "tr"}4 Eksenli Robot Kol{:else}4-Axis Robotic Arm{/if}</span>
        </div>
        <div class="cv-details">
          <h3>{#if $lang === "tr"}Bitirme Projesi (Bireysel){:else}Capstone Project (Individual){/if}</h3>
          <p>
            {#if $lang === "tr"}
              Fusion 360'ta tasarladığım, 3B yazıcıyla PETG'den ürettiğim, kayış-kasnak redüktörlü ve kremayer dişli tutuculu robot kol. Motor ve mil seçimini tork ve mukavemet hesaplarıyla yaptım; Arduino Mega üzerinde eş zamanlı eksen hareketi ve homing içeren kontrol yazılımını geliştiriyorum.
            {:else}
              Designed in Fusion 360 and 3D-printed in PETG, with belt-and-pulley reduction and a rack-and-pinion gripper. Selected motors and shafts through torque and strength calculations; developing control software on an Arduino Mega with synchronized multi-axis motion and homing.
            {/if}
          </p>
        </div>
      </div>

      <div class="cv-item">
        <div class="cv-meta">
          <span class="cv-date">2026</span>
          <span class="cv-place">NexusControl Sim</span>
        </div>
        <div class="cv-details">
          <h3>{#if $lang === "tr"}Endüstriyel Robot Kolu Simülasyon Yazılımı (Bireysel Proje){:else}Industrial Robot Arm Simulator (Personal Project){/if}</h3>
          <p>
            {#if $lang === "tr"}
              Python ve PyBullet ile URDF/Xacro tabanlı robot kollarını yükleyen; ileri/ters kinematik, çarpışma denetimli rota planlama, engelden kaçış ve acil stop içeren bir simülatör geliştirdim. Ters dinamikle eklem torku ve enerji tüketimini hesaplayıp hızlı ve ekonomik hareket profillerini süre, enerji ve maliyet açısından karşılaştırdım.
            {:else}
              Built a Python/PyBullet simulator that loads any URDF/Xacro robot arm, with forward/inverse kinematics, collision-checked route planning, obstacle detours and an emergency stop. Used inverse dynamics to estimate joint torques and energy use, comparing fast and economic motion profiles by time, energy and cost.
            {/if}
          </p>
          <div class="project-links">
            <a class="project-link" href="https://github.com/m3rtg/NexusControl-sim" target="_blank" rel="noreferrer">
              GitHub
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div class="cv-item">
        <div class="cv-meta">
          <span class="cv-date">2024 — 2025</span>
          <span class="cv-place">UARTEK Hava Savunma Sistemi</span>
        </div>
        <div class="cv-details">
          <h3>{#if $lang === "tr"}GUI / Teknofest{:else}GUI / Teknofest{/if}</h3>
          <p>
            {#if $lang === "tr"}
              Galvonometre tabanlı hava savunma sistemi için otonom ve manuel yönetimi sağlayan kullanıcı arayüzünü geliştirdim; Teknofest'e başvurduk.
            {:else}
              Developed the user interface enabling autonomous and manual control for a galvanometer-based air defence system; submitted to Teknofest.
            {/if}
          </p>
        </div>
      </div>

      <div class="cv-item">
        <div class="cv-meta">
          <span class="cv-date">2023 — 2025</span>
          <span class="cv-place">UARTEK Rover</span>
        </div>
        <div class="cv-details">
          <h3>{#if $lang === "tr"}Robotik{:else}Robotics{/if}</h3>
          <p>
            {#if $lang === "tr"}
              ERC ve CIRC yarışmalarına başvuran ekipte robot kol geliştirme ve simülasyon hazırlama görevlerinde yer aldım.
            {:else}
              In the team applying to ERC and CIRC competitions, I worked on robotic arm development and simulation preparation.
            {/if}
          </p>
          <div class="project-links">
            <a class="project-link" href="https://www.youtube.com/watch?v=LU82qFIDWTU" target="_blank" rel="noreferrer">
              2024
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
            <a class="project-link" href="https://www.youtube.com/watch?v=Zjbt3IUMxvc" target="_blank" rel="noreferrer">
              2025
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div class="cv-item">
        <div class="cv-meta">
          <span class="cv-date">2022 — 2023</span>
          <span class="cv-place">Poyraz Robotaksi</span>
        </div>
        <div class="cv-details">
          <h3>{#if $lang === "tr"}Otonom Sistemler{:else}Autonomous Systems{/if}</h3>
          <p>
            {#if $lang === "tr"}
              MCBÜ Bilim ve Teknoloji Kulübü bünyesindeki ekipte aktif rol aldım. "Karaçor" isimli otonom aracımızla Robotaksi-Binek Otonom Araç Yarışması'nda finalist olduk.
            {:else}
              Active role in the university team. With our autonomous vehicle "Karaçor" we became finalists in the Robotaxi-Passenger Autonomous Vehicle Competition.
            {/if}
          </p>
          <div class="project-links">
            <a class="project-link" href="https://www.youtube.com/watch?v=TmRs7XQ3giY" target="_blank" rel="noreferrer">
              {#if $lang === 'tr'}Proje Videosu{:else}Project Video{/if}
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="cv-section">
      <h2>{#if $lang === "tr"}Yetenekler{:else}Skills{/if}</h2>
      <div class="cv-skills">
        <div class="skill-category">
          <h3>{#if $lang === "tr"}Yazılım Geliştirme{:else}Software Dev{/if}</h3>
          <ul>
            <li>JavaScript (Node.js, SvelteKit, Express)</li>
            <li>Python (PyTorch)</li>
            <li>HTML & CSS</li>
          </ul>
        </div>
        <div class="skill-category">
          <h3>{#if $lang === "tr"}Otomasyon & Robotik{:else}Automation & Robotics{/if}</h3>
          <ul>
            <li>ROS2</li>
            <li>TIA Portal</li>
            <li>DIADesigner, DOPSoft</li>
            <li>SolidWorks</li>
          </ul>
        </div>
      </div>
    </section>

  </div>
</div>

<style>
  .resume-page {
    max-width: 860px;
    margin: 0 auto;
    padding: 6rem 2rem 4rem;
  }
  
  .page-header {
    margin-bottom: 4rem;
  }
  
  .section-label {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--highlight);
    margin-bottom: 1rem;
  }
  
  .page-header h1 {
    font-size: clamp(2.5rem, 5vw, 3.5rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    color: var(--fg);
    margin-bottom: 1rem;
  }
  
  .header-sub {
    font-size: 1.1rem;
    color: var(--fg-secondary);
    margin-bottom: 2rem;
    max-width: 500px;
    line-height: 1.6;
  }
  
  .btn-download {
    display: inline-flex;
    align-items: center;
    gap: 0.6rem;
    background: var(--fg);
    color: var(--bg);
    padding: 0.8rem 1.6rem;
    border-radius: 10px;
    font-weight: 600;
    font-size: 0.95rem;
    text-decoration: none;
    transition: opacity 0.2s, transform 0.2s;
  }
  
  .btn-download:hover {
    opacity: 0.9;
    transform: translateY(-1px);
  }

  /* ═══ Content layout ═══ */
  .resume-content {
    display: flex;
    flex-direction: column;
    gap: 4rem;
  }
  
  .cv-section h2 {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--fg);
    margin-bottom: 2rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid var(--border);
  }

  .cv-item {
    display: grid;
    grid-template-columns: 240px 1fr;
    gap: 2rem;
    margin-bottom: 2.5rem;
  }
  
  .cv-item:last-child {
    margin-bottom: 0;
  }

  .cv-meta {
    display: flex;
    flex-direction: column;
    gap: 0.4rem;
  }

  .cv-date {
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--fg-muted);
  }

  .cv-place {
    font-size: 1rem;
    font-weight: 600;
    color: var(--fg);
  }

  .cv-details h3 {
    font-size: 1.1rem;
    font-weight: 700;
    color: var(--highlight);
    margin-bottom: 0.6rem;
  }

  .cv-details p {
    font-size: 0.95rem;
    line-height: 1.7;
    color: var(--fg-secondary);
  }

  .project-links {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
    margin-top: 0.875rem;
  }

  .project-link {
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
    font-size: 0.8rem;
    font-weight: 600;
    color: var(--fg-muted);
    text-decoration: none;
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 0.3rem 0.7rem;
    transition: color 0.18s, border-color 0.18s, background 0.18s;
  }

  .project-link:hover {
    color: var(--fg);
    border-color: var(--border-strong);
    background: var(--bg-tertiary);
  }

  /* Skills grid */
  .cv-skills {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 3rem;
  }

  .skill-category h3 {
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--fg);
    margin-bottom: 1rem;
  }

  .skill-category ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  .skill-category li {
    font-size: 0.95rem;
    color: var(--fg-secondary);
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  .skill-category li::before {
    content: "";
    display: block;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: var(--highlight);
  }

  @media (max-width: 768px) {
    .cv-item {
      grid-template-columns: 1fr;
      gap: 0.75rem;
    }
    .resume-page {
      padding: 4rem 1.5rem;
    }
  }
</style>
