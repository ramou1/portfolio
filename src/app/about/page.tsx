"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaSass,
  FaReact,
  FaAngular,
  FaWordpress,
  FaBootstrap,
  FaWix,
  FaNodeJs,
  FaGitAlt,
  FaJs,
} from "react-icons/fa";
import {
  SiTailwindcss,
  SiTypescript,
  SiIonic,
  SiFirebase,
  SiAdobephotoshop,
  SiAdobeillustrator,
  SiAdobexd,
  SiFlutter,
  SiReact,
  SiNextdotjs,
  SiPrisma,
  SiCypress,
  SiVite,
} from "react-icons/si";
import { useI18n } from "@/i18n/LocaleProvider";

export default function About() {
  const { locale, t } = useI18n();
  const fadeInVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const techIcons = [
    { Icon: SiTypescript, name: "TypeScript" },
    { Icon: FaJs, name: "JavaScript" },
    { Icon: FaAngular, name: "Angular" },
    { Icon: FaReact, name: "React" },
    { Icon: SiNextdotjs, name: "Next.js" },
    { Icon: SiIonic, name: "Ionic" },
    { Icon: SiReact, name: "React Native" },
    { Icon: SiFlutter, name: "Flutter" },
    { Icon: FaHtml5, name: "HTML" },
    { Icon: FaCss3Alt, name: "CSS" },
    { Icon: FaSass, name: "SASS" },
    { Icon: SiTailwindcss, name: "Tailwind" },
    { Icon: FaBootstrap, name: "Bootstrap" },
    { Icon: FaNodeJs, name: "Node.js" },
    { Icon: SiFirebase, name: "Firebase" },
    { Icon: SiPrisma, name: "Prisma" },
    { Icon: SiCypress, name: "Cypress" },
    { Icon: SiVite, name: "Vite" },
    { Icon: FaGitAlt, name: "Git" },
    { Icon: SiAdobephotoshop, name: "Photoshop" },
    { Icon: SiAdobeillustrator, name: "Illustrator" },
    { Icon: SiAdobexd, name: "Adobe XD" },
    { Icon: FaWordpress, name: "WordPress" },
    { Icon: FaWix, name: "Wix" },
  ];

  return (
    // w-full
    <div className="w-full md:w-5xl max-w-7xl mx-auto mt-12 px-4 space-y-16">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInVariants}
        className="grid md:grid-cols-3 gap-8 items-center"
      >
        <div className="flex flex-col items-center">
          <div className="w-64 h-64 rounded-3xl overflow-hidden">
            <Image
              src="/images/profile.jpeg"
              alt="Ramon Oliveira"
              width={192}
              height={192}
              className="object-cover w-full h-full"
            />
          </div>

          <h2 className="mt-4 text-2xl font-bold">Ramon Oliveira</h2>
        </div>
        <div className="md:col-span-2 text-center md:text-left">
          <h1 className="text-5xl font-bold mb-2">{t.aboutTitle}</h1>
          <p className="text-lg">
            {locale === "en" ? (
              <>
                Frontend developer with more than eight years of experience
                building web and mobile applications. I work with{" "}
                <span className="hover:bg-[var(--accent-color)]">Angular</span>,{" "}
                <span className="hover:bg-[var(--web-color)]">TypeScript</span>,{" "}
                <span className="hover:bg-[var(--accent-color)]">React</span>,{" "}
                <span className="hover:bg-[var(--web-color)]">Next.js</span>,{" "}
                <span className="hover:bg-[var(--accent-color)]">Ionic</span> and{" "}
                <span className="hover:bg-[var(--web-color)]">Node.js</span>.
                I have shipped products in finance and insurance for Serasa,
                Bradesco and Porto Seguro, from corporate platforms and training
                systems to digital insurance journeys, REST APIs and existing
                products that needed to evolve.
              </>
            ) : (
              <>
                Desenvolvedor frontend com mais de oito anos de experiência em
                aplicações web e mobile. Trabalho com{" "}
                <span className="hover:bg-[var(--accent-color)]">Angular</span>,{" "}
                <span className="hover:bg-[var(--web-color)]">TypeScript</span>,{" "}
                <span className="hover:bg-[var(--accent-color)]">React</span>,{" "}
                <span className="hover:bg-[var(--web-color)]">Next.js</span>,{" "}
                <span className="hover:bg-[var(--accent-color)]">Ionic</span> e{" "}
                <span className="hover:bg-[var(--web-color)]">Node.js</span>.
                Atuei nos setores financeiro e de seguros, em projetos para
                Serasa, Bradesco e Porto Seguro: plataformas corporativas,
                sistemas de treinamento e jornadas digitais de contratação, com
                integração a APIs REST e evolução de produtos que já estavam no ar.
              </>
            )}
          </p>
        </div>
      </motion.div>

      <hr className="border-t-2 border-[var(--first-color)]" />

      <div className="text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInVariants}
        >
          <h2 className="text-4xl font-bold mb-2 text-center">{t.journeyTitle}</h2>
          <div className="text-lg mb-8 space-y-6 text-left">
            {locale === "en" ? (
              <>
                <p>
                  At act digital I evolved a real-time CPF and CNPJ monitoring
                  platform for Serasa with Angular and TypeScript. I redesigned
                  the home page from client feedback, Jira requirements, design
                  prototypes and session analysis, and improved alerts,
                  documents and the corporate structure views. I also helped
                  define a Score API contract and kept Cypress regression tests,
                  including UAT checks.
                </p>
                <p>
                  At GV2C I built a full-stack app for containers and sea routes
                  with Angular, TypeScript, Tailwind, Node.js and Prisma,
                  including the data model and a Linux deploy. I modernized
                  Bradesco&apos;s supplier course platform, redesigned the Open
                  Cash Hub landing page and built a Porto Seguro insurance MVP
                  in React and Next.js, connected to a Java and Spring Boot
                  backend.
                </p>
                <p>
                  At Be220 I shipped hybrid apps with Ionic, Angular, TypeScript
                  and Firebase: nutrition menus calculated from user goals,
                  two-way communication with Android water machines, and
                  accessibility for a domestic-workers app. Since 2018, at Onda
                  TKM, I have also built institutional sites, landing pages and
                  stores, and handled domains, DNS, SSL, SEO and email marketing.
                </p>
              </>
            ) : (
              <>
                <p>
                  Na act digital, evoluí uma plataforma de monitoramento em
                  tempo real de CPFs e CNPJs para o Serasa, com Angular e
                  TypeScript. Reformulei a página inicial a partir de feedback
                  de clientes, requisitos no Jira, protótipos e análise de
                  sessões, e avancei as áreas de alertas, documentos e quadro
                  societário. Também ajudei a definir o contrato de uma API de
                  Score e mantive testes de regressão com Cypress, incluindo
                  validações em UAT.
                </p>
                <p>
                  Na GV2C, construí uma aplicação full stack para contêineres e
                  rotas marítimas, com Angular, TypeScript, Tailwind, Node.js e
                  Prisma, da modelagem dos dados à publicação em servidor Linux.
                  Modernizei a plataforma de cursos para fornecedores do
                  Bradesco, redesenhei a landing page do Open Cash Hub e
                  desenvolvi um MVP de contratação de seguros para a Porto
                  Seguro em React e Next.js, integrado a um backend em Java e
                  Spring Boot.
                </p>
                <p>
                  Na Be220, desenvolvi aplicativos híbridos com Ionic, Angular,
                  TypeScript e Firebase: geração de cardápios a partir dos
                  objetivos de cada pessoa, comunicação com máquinas Android de
                  água saborizada e acessibilidade em um app para trabalhadoras
                  domésticas. Desde 2018, na Onda TKM, também crio sites
                  institucionais, landing pages e lojas, e cuido de domínio,
                  DNS, SSL, SEO e e-mail marketing.
                </p>
              </>
            )}
          </div>
        </motion.div>
      </div>

      <hr className="border-t-2  border-[var(--second-color)]" />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInVariants}
      >
        <h2 className="text-4xl font-bold mb-4 text-center">{t.skillsTitle}</h2>
        <div className="w-full max-w-3xl flex flex-wrap justify-center gap-6 mx-auto mb-12">
          {techIcons.map(({ Icon, name }, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.1 }}
              whileInView={{ opacity: 1 }}
              className="flex flex-col items-center"
            >
              {/* text-gray-700 */}
              <Icon className="text-6xl text-[var(--accent-color)] mb-2" />
              <span className="text-xs text-[var(--accent-color)] font-bold">
                {name}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
