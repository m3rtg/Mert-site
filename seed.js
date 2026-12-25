import mongoose from 'mongoose';
import { readFileSync } from 'fs';
import { Project } from './src/lib/server/models/Project.js';
import { Skill } from './src/lib/server/models/Skill.js';

const envFile = readFileSync('.env', 'utf-8');
const mongoUriLine = envFile.split('\n').find(line => line.startsWith('MONGODB_URI='));
const MONGODB_URI = mongoUriLine.substring('MONGODB_URI='.length).trim();

const projects = [
    {
        slug: "4-eksenli-robot-kol",
        order: 1,
        period: "2026",
        category_tr: "Bitirme Projesi · Devam Ediyor",
        category_en: "Capstone Project · In Progress",
        title_tr: "4 Eksenli Robot Kol",
        title_en: "4-Axis Robotic Arm",
        desc_tr: "Fusion 360'ta tasarladığım, 3B yazıcıyla PETG'den ürettiğim, kayış-kasnak redüktörlü ve kremayer dişli tutuculu robot kol. Motor ve mil seçimini tork ve mukavemet hesaplarıyla yaptım; Arduino Mega üzerinde eş zamanlı eksen hareketi ve homing içeren kontrol yazılımını geliştiriyorum.",
        desc_en: "Designed in Fusion 360 and 3D-printed in PETG, with belt-and-pulley reduction and a rack-and-pinion gripper. Selected motors and shafts through torque and strength calculations; developing control software on an Arduino Mega with synchronized multi-axis motion and homing.",
        links: []
    },
    {
        slug: "nexuscontrol-sim",
        order: 2,
        period: "2026",
        category_tr: "Robotik & Simülasyon",
        category_en: "Robotics & Simulation",
        title_tr: "NexusControl Sim",
        title_en: "NexusControl Sim",
        desc_tr: "Endüstriyel robot kolları için geliştirdiğim masaüstü simülasyon ve kontrol yazılımı. Herhangi bir URDF/Xacro modelini (varsayılan: Fanuc LR Mate 200iC) yükleyip eksenleri teach pendant düzeninde hareket ettirebilir, ters kinematikle hedef noktaya rota çıkarabilirsiniz. Rotalar çalışmadan önce çarpışmalara karşı denetlenir. Engel varsa üstünden kaçış rotası planlanır, temas anında acil stop devreye girer. Ters dinamikle eklem torkları ve elektrik tüketimi hesaplanır; Hızlı ve Ekonomik hareket profilleri süre, enerji ve maliyet açısından karşılaştırılır.\n\nPython · PyBullet · OpenGL · CustomTkinter",
        desc_en: "A desktop simulation and control tool for industrial robot arms. Load any URDF/Xacro model (default: Fanuc LR Mate 200iC), jog every axis from a teach-pendant style interface, and plan routes to a target with inverse kinematics. Routes are checked for collisions before they run. If an obstacle is in the way, a detour over it is planned, and any contact triggers an emergency stop. Joint torques and electrical consumption come from inverse dynamics, and Fast and Economic motion profiles are compared by time, energy and cost.\n\nPython · PyBullet · OpenGL · CustomTkinter",
        links: [
            {
                title_tr: "GitHub",
                title_en: "GitHub",
                url: "https://github.com/m3rtg/NexusControl-sim"
            }
        ]
    },
    {
        slug: "uartek-hava-savunma",
        order: 3,
        period: "2024 – 2025",
        category_tr: "GUI / Teknofest",
        category_en: "GUI / Teknofest",
        title_tr: "UARTEK Hava Savunma Sistemi",
        title_en: "UARTEK Air Defence System",
        desc_tr: "Galvonometre tabanlı hava savunma sistemi için otonom ve manuel yönetimi sağlayan kullanıcı arayüzünü geliştirdim; Teknofest'e başvurduk.",
        desc_en: "Developed the user interface enabling autonomous and manual control for a galvanometer-based air defence system; submitted to Teknofest.",
        links: []
    },
    {
        slug: "uartek-rover",
        order: 4,
        period: "2023 – 2025",
        category_tr: "Robotik",
        category_en: "Robotics",
        title_tr: "UARTEK Rover",
        title_en: "UARTEK Rover",
        desc_tr: "ERC ve CIRC yarışmalarına başvuran ekipte robot kol geliştirme ve simülasyon hazırlama görevlerinde yer aldım.",
        desc_en: "In the team applying to ERC and CIRC competitions, I worked on robotic arm development and simulation preparation.",
        links: [
            {
                title_tr: "2024",
                title_en: "2024",
                url: "https://www.youtube.com/watch?v=LU82qFIDWTU"
            },
            {
                title_tr: "2025",
                title_en: "2025",
                url: "https://www.youtube.com/watch?v=Zjbt3IUMxvc"
            }
        ]
    },
    {
        slug: "poyraz-robotaksi",
        order: 5,
        period: "2022 – 2023",
        category_tr: "Otonom Sistemler",
        category_en: "Autonomous Systems",
        title_tr: "Poyraz Robotaksi",
        title_en: "Poyraz Robotaxi",
        desc_tr: "MCBÜ Bilim ve Teknoloji Kulübü bünyesindeki ekipte aktif rol aldım. \"Karaçor\" isimli otonom aracımızla Robotaksi-Binek Otonom Araç Yarışması'nda finalist olduk.",
        desc_en: "Active role in the university team. With our autonomous vehicle \"Karaçor\" we became finalists in the Robotaxi-Passenger Autonomous Vehicle Competition.",
        links: [
            {
                title_tr: "Proje Videosu",
                title_en: "Project Video",
                url: "https://www.youtube.com/watch?v=TmRs7XQ3giY"
            }
        ]
    }
];

const skills = [
    { category: "languages", name: "JavaScript", level: 90 },
    { category: "languages", name: "Python", level: 85 },
    { category: "languages", name: "HTML", level: 95 },
    { category: "languages", name: "CSS", level: 90 },
    { category: "frameworks", name: "SvelteKit", level: 85 },
    { category: "frameworks", name: "Node.js", level: 80 },
    { category: "frameworks", name: "Express", level: 80 },
    { category: "tools", name: "SolidWorks", level: 75 },
    { category: "tools", name: "TIA Portal", level: 70 },
    { category: "tools", name: "DIADesigner", level: 70 },
    { category: "tools", name: "DOPSoft", level: 70 },
    { category: "tools", name: "ROS2", level: 65 },
    { category: "tools", name: "PyTorch", level: 60 }
];

async function seed() {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log("Veritabanina baglanildi.");
        
        await Project.deleteMany({});
        await Skill.deleteMany({});
        console.log("Eski veriler temizlendi.");

        await Project.insertMany(projects);
        await Skill.insertMany(skills);
        console.log("Projeler ve yetenekler basariyla eklendi!");
        
        process.exit(0);
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
}

seed();
