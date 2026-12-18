<script>
  import { lang } from '$lib/stores';

  const content = {
    tr: {
      back: '← Projeler',
      category: 'Robotik & Simülasyon',
      subtitle: 'Endüstriyel Robot Kolu Simülasyon ve Kontrol Yazılımı',
      sections: [
        {
          title: 'Genel bakış',
          text: "NexusControl Sim, bir endüstriyel robot kolunu gerçek donanıma dokunmadan yönetmek için geliştirdiğim bir masaüstü uygulaması. Bir robotu yükleyip eksenlerini elle sürmek, bir noktaya ulaşmak için rota planlamak, bu rotanın güvenli olup olmadığını önceden görmek ve hareketin ne kadar enerji harcayacağını hesaplamak için tasarlandı. Arayüz, sahada kullanılan teach pendant'lardan esinleniyor: solda mod anahtarı ve kontrol paneli, ortada 3B sahne, sağda canlı güç, durum ve hesap raporu bulunuyor."
        },
        {
          title: 'Model yükleme',
          text: "Uygulama tek bir robota bağlı değil. URDF ya da ROS/ROS2 Xacro dosyası seçildiğinde `package://` yolları, eksik mesh dosyaları ve ROS2'ye özgü komutlar ROS kurulu olmadan çözülüyor. Eklemler (döner ve lineer, 6'dan fazla eksen ve gripper dahil), uç işlevci, robot kaidesi ve erişim mesafesi otomatik algılanıyor, kamera da modele göre konumlanıyor. Kütle bilgisi olmayan modellerde her parçanın kütlesi ve ataleti geometrinin konveks gövde hacminden tahmin ediliyor. Fanuc LR Mate 200iC, ABB IRB 4400 ve Fanuc CR-35iA ile test edildi."
        },
        {
          title: 'Manuel kontrol ve ileri kinematik',
          text: 'Her eksen −/+ tuşlarıyla %1, %10 ve %100 hızlarında sürülebiliyor. Göstergeyi sürükleyerek ya da tam değer yazarak da konum verilebiliyor, geri al/ileri al destekleniyor. İleri kinematik raporu eklem açılarını, uç noktanın konumunu ve 4×4 homojen dönüşüm matrisini gösteriyor.'
        },
        {
          title: 'Hedef, ters kinematik ve rota planlama',
          text: 'Hedef, üstten görünüş erişim haritasına tıklanarak ya da X/Y/Z yazılarak veriliyor. Ters kinematik, eklem sınırları içinde birden çok başlangıç pozundan çözülüyor ve en isabetli güvenli çözüm seçiliyor. Doğrudan yol bir engele değiyorsa planlayıcı artan irtifalarda bir kaçış rotası arıyor: önce yukarı çıkıyor, taban etrafında yay çizerek hedefin üstüne geliyor, sonra iniyor. Rota alttaki şeritte duraklar halinde görünüyor; herhangi bir durağa tıklanınca robot oraya kadar olan adımları sırayla oynatıyor.'
        },
        {
          title: 'Güvenlik',
          text: "Rotadaki her durak, çalıştırılmadan önce gövde içi çarpışmaya, kaideye, zemine ve engele karşı denetleniyor; duraklar arasındaki yol da kaide, zemin ve engel için adım adım örnekleniyor. Riskli rotalar kilitleniyor. Hareket sırasında saniyede 20 kez temas kontrolü yapılıyor; bir çarpışma ya da motorun tork sınırında takılıp kalması acil stop'u tetikliyor ve kontroller kilitleniyor. Mantar tipi acil stop butonu da elle kullanılabiliyor."
        },
        {
          title: 'Enerji ve maliyet',
          text: 'Her hareket için gereken eklem torkları ters dinamikten (yerçekimi, ivme ve Coriolis) hesaplanıyor; taşınan yük uç noktaya eklenen bir kütle olarak modelleniyor. Elektrik gücü üç terimden oluşuyor: mekanik gücün verime bölümü, motor bakır kaybı ve bekleme gücü. Motorlar robot ağırlığından otomatik boyutlandırılabiliyor ya da robotun toplam gücü veya eksen bazında motor etiketi (servo/step, tork, redüktör oranı) girilebiliyor. Her rota iki profille karşılaştırılıyor: trapez hız profilli Hızlı ve S-eğrili Ekonomik. Karşılaştırma süre, Wh, tepe güç ve TL maliyet üzerinden yapılıyor; motor sınırını aşan eksenler için uyarı veriliyor. Canlı güç grafiği ile kWh ve maliyet sayacı sürekli güncelleniyor.'
        },
        {
          title: 'Mimari',
          text: "Uygulama birbirinden ayrılmış katmanlardan oluşuyor: simülasyon, kinematik, telemetri ve model yükleme çekirdeği, bunların üstünde de arayüz. Fizik sabit adımla 240 Hz'de ayrı bir iş parçacığında çalışıyor. Görüntü, ModernGL ile yazdığım OpenGL 3.3 tabanlı ayrı bir render iş parçacığında, yalnızca sahne değiştiğinde üretiliyor; 1200×1600'e kadar yüksek çözünürlükte render seçeneği var. Arayüz Türkçe ve İngilizce destekliyor."
        },
        {
          title: 'Çözdüğüm bazı teknik sorunlar',
          items: [
            "Python'un çöp toplayıcısı Tk nesnelerini arka plan iş parçacıklarında silip uygulamayı çökertiyordu. Toplamayı arayüz iş parçacığına taşıyarak bu sorunu çözdüm.",
            'Bullet, tahmini kütleli büyük parçaların ataletini yuvarlama hatası yüzünden reddediyordu. Kütle ve kütle merkezini ikinin kuvvetleri ızgarasına yuvarlayarak hesabı kararlı hale getirdim.',
            'Deneme duruşlarında temas sorgusu son fizik adımını gördüğü için her duruşu "güvenli" sayıyordu. Geometrik mesafe sorgusuna geçerek bu sorunu giderdim.'
          ]
        }
      ],
      techTitle: 'Teknolojiler'
    },
    en: {
      back: '← Projects',
      category: 'Robotics & Simulation',
      subtitle: 'Industrial Robot Arm Simulation and Control Software',
      sections: [
        {
          title: 'Overview',
          text: 'NexusControl Sim is a desktop application I built to operate an industrial robot arm without touching real hardware. It is designed for loading a robot and jogging its axes by hand, planning a route to a point, seeing in advance whether that route is safe, and calculating how much energy the motion will use. The interface is inspired by the teach pendants used in the field: the mode switch and control panel are on the left, the 3D scene is in the middle, and live power, status and the calculation report are on the right.'
        },
        {
          title: 'Model loading',
          text: 'The application is not tied to a single robot. When a URDF or ROS/ROS2 Xacro file is selected, `package://` paths, missing mesh files and ROS2-specific commands are resolved without a ROS installation. Joints (revolute and linear, including more than 6 axes and grippers), the end effector, the robot base and the reach are detected automatically, and the camera is positioned to fit the model. For models without mass data, the mass and inertia of each part are estimated from the convex hull volume of its geometry. Tested with the Fanuc LR Mate 200iC, ABB IRB 4400 and Fanuc CR-35iA.'
        },
        {
          title: 'Manual control and forward kinematics',
          text: 'Each axis can be jogged with the −/+ buttons at 1%, 10% and 100% speed. Positions can also be set by dragging the gauge or typing an exact value, and undo/redo is supported. The forward kinematics report shows the joint angles, the position of the end point and the 4×4 homogeneous transformation matrix.'
        },
        {
          title: 'Target, inverse kinematics and route planning',
          text: 'A target is set by clicking the top-view reach map or by typing X/Y/Z. Inverse kinematics is solved within the joint limits from multiple starting poses, and the most accurate safe solution is selected. If the direct path touches an obstacle, the planner searches for a detour at increasing heights: it first moves up, arcs around the base until it is above the target, then descends. The route appears as a series of stops in the strip at the bottom; clicking any stop makes the robot play the steps up to it in order.'
        },
        {
          title: 'Safety',
          text: 'Before a route runs, every stop on it is checked for self-collision and for collisions with the base, the floor and the obstacle; the path between stops is also sampled step by step for the base, floor and obstacle. Risky routes are locked. During motion, contacts are checked 20 times per second; a collision, or a motor stalling at its torque limit, triggers the emergency stop and locks the controls. A mushroom-style emergency stop button can also be used manually.'
        },
        {
          title: 'Energy and cost',
          text: 'The joint torques required for each motion are calculated from inverse dynamics (gravity, acceleration and Coriolis); the carried load is modelled as a mass attached to the end point. Electrical power consists of three terms: mechanical power divided by efficiency, motor copper loss and standby power. Motors can be sized automatically from the weight of the robot, or you can enter the total power of the robot or per-axis motor ratings (servo/stepper, torque, gear ratio). Every route is compared using two profiles: Fast, with a trapezoidal velocity profile, and Economic, with an S-curve. They are compared by time, Wh, peak power and cost in TL, with a warning for axes that exceed their motor limits. The live power graph and the kWh and cost counters are updated continuously.'
        },
        {
          title: 'Architecture',
          text: 'The application is made up of separate layers: a core for simulation, kinematics, telemetry and model loading, with the interface on top. Physics runs at a fixed 240 Hz step in its own thread. The image is produced only when the scene changes, in a separate OpenGL 3.3 render thread that I wrote with ModernGL; there is a high-resolution render option up to 1200×1600. The interface supports Turkish and English.'
        },
        {
          title: 'Some technical problems I solved',
          items: [
            "Python's garbage collector was deleting Tk objects in background threads and crashing the application. I solved this by moving collection to the interface thread.",
            'Bullet was rejecting the inertia of large parts with estimated mass because of rounding error. I made the calculation stable by rounding the mass and centre of mass to a power-of-two grid.',
            'For trial poses, the contact query only saw the last physics step, so it counted every pose as "safe". I fixed this by switching to a geometric distance query.'
          ]
        }
      ],
      techTitle: 'Technologies'
    }
  };

  const technologies = ['Python', 'PyBullet', 'ModernGL/OpenGL', 'GLFW', 'trimesh', 'NumPy', 'CustomTkinter', 'xacro', 'URDF'];

  $: t = $lang === 'tr' ? content.tr : content.en;
</script>

<svelte:head>
  <title>NexusControl Sim: {t.subtitle}</title>
  <meta name="description" content={t.sections[0].text} />
</svelte:head>

<article class="detail-page">
  <header class="page-header">
    <a class="back-link" href="/#projects">{t.back}</a>
    <div class="section-label">{t.category} · 2026</div>
    <h1>NexusControl Sim</h1>
    <p class="header-sub">{t.subtitle}</p>
    <a class="project-link" href="https://github.com/m3rtg/NexusControl-sim" target="_blank" rel="noreferrer">
      GitHub
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
    </a>
  </header>

  {#each t.sections as section}
    <section class="detail-section">
      <h2>{section.title}</h2>
      {#if section.text}
        <!-- Backtick'ler arasındaki parçalar kod olarak gösterilir -->
        <p>{#each section.text.split('`') as part, i}{#if i % 2}<code>{part}</code>{:else}{part}{/if}{/each}</p>
      {/if}
      {#if section.items}
        <ul>
          {#each section.items as item}
            <li>{item}</li>
          {/each}
        </ul>
      {/if}
    </section>
  {/each}

  <section class="detail-section">
    <h2>{t.techTitle}</h2>
    <div class="pills">
      {#each technologies as tech}
        <span class="pill">{tech}</span>
      {/each}
    </div>
  </section>
</article>

<style>
  .detail-page {
    max-width: 760px;
    margin: 0 auto;
    padding: 6rem 2rem 4rem;
  }

  .page-header {
    margin-bottom: 3.5rem;
  }

  .back-link {
    display: inline-block;
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--fg-muted);
    text-decoration: none;
    margin-bottom: 2rem;
    transition: color 0.18s;
  }
  .back-link:hover { color: var(--fg); }

  .section-label {
    font-size: 0.75rem;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--highlight);
    margin-bottom: 1rem;
  }

  h1 {
    font-size: clamp(2.25rem, 5vw, 3.5rem);
    font-weight: 800;
    letter-spacing: -0.03em;
    line-height: 1.1;
    color: var(--fg);
    margin-bottom: 1rem;
  }

  .header-sub {
    font-size: 1.1rem;
    line-height: 1.6;
    color: var(--fg-secondary);
    margin-bottom: 1.5rem;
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

  .detail-section {
    margin-bottom: 2.5rem;
  }
  .detail-section:last-child { margin-bottom: 0; }

  h2 {
    font-size: 1.3rem;
    font-weight: 700;
    letter-spacing: -0.01em;
    color: var(--fg);
    margin-bottom: 0.75rem;
  }

  .detail-section p,
  .detail-section li {
    font-size: 1rem;
    line-height: 1.8;
    color: var(--fg-secondary);
  }

  .detail-section ul {
    padding-left: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
  }
  .detail-section li::marker { color: var(--highlight); }

  code {
    font-family: 'JetBrains Mono', monospace;
    font-size: 0.875em;
    color: var(--fg);
    background: var(--bg-tertiary);
    border-radius: 4px;
    padding: 0.1em 0.35em;
  }

  .pills {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  .pill {
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--fg-secondary);
    background: var(--bg-tertiary);
    border: 1px solid var(--border);
    border-radius: 6px;
    padding: 0.3rem 0.65rem;
  }

  @media (max-width: 768px) {
    .detail-page { padding: 3rem 1.25rem; }
  }
</style>
