import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaJava,
  FaPython,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaDatabase,
  FaBrain,
  FaMicrochip,
  FaCode,
  FaServer,
  FaLayerGroup,
  FaShieldAlt,
  FaNetworkWired,
  FaTerminal,
  FaSearch,
  FaProjectDiagram,
  FaEye,
  FaCubes,
} from 'react-icons/fa';
import {
  SiNextdotjs,
  SiTailwindcss,
  SiFastapi,
  SiPostgresql,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiRust,
  SiC,
  SiExpress,
  SiPrisma,
  SiOpencv,
  SiVercel,
  SiPostman,
  SiLangchain,
  SiFramer,
  SiSqlalchemy,
  SiJsonwebtokens,
  SiPydantic,
  SiRender,
} from 'react-icons/si';
import { skillGroups } from '../constants/data';

const iconMap = {
  java: FaJava,
  python: FaPython,
  javascript: FaJs,
  c: SiC,
  rust: SiRust,
  react: FaReact,
  nextjs: SiNextdotjs,
  tailwind: SiTailwindcss,
  framer: SiFramer,
  fastapi: SiFastapi,
  nodejs: FaNodeJs,
  express: SiExpress,
  jwt: SiJsonwebtokens,
  pydantic: SiPydantic,
  api: FaServer,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  mongodb: SiMongodb,
  redis: SiRedis,
  qdrant: FaCubes,
  chromadb: FaDatabase,
  sqlalchemy: SiSqlalchemy,
  prisma: SiPrisma,
  shield: FaShieldAlt,
  ml: FaBrain,
  dl: FaProjectDiagram,
  nlp: FaCode,
  cv: FaEye,
  cnn: FaLayerGroup,
  opencv: SiOpencv,
  langchain: SiLangchain,
  langgraph: FaNetworkWired,
  rag: FaDatabase,
  llm: FaMicrochip,
  mcp: FaTerminal,
  search: FaSearch,
  dsa: FaCode,
  architecture: FaLayerGroup,
  dbdesign: FaDatabase,
  cache: SiRedis,
  loadbalancer: FaNetworkWired,
  git: FaGitAlt,
  github: FaGithub,
  vscode: FaTerminal,
  postman: SiPostman,
  vercel: SiVercel,
  render: SiRender,
  roboflow: FaEye,
};

export default function Skills() {
  const [activeTab, setActiveTab] = useState('core');
  const currentGroup =
    skillGroups.find((group) => group.id === activeTab) || skillGroups[0];

  return (
    <section
      id="skills"
      className="relative px-5 sm:px-10 md:px-12 lg:px-16 py-12 md:py-16 border-t border-white/[0.04]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Centered Title matching img-1 */}
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#F5F3F0]">
            My Skills
          </h2>
          <p className="text-xs sm:text-sm text-[#9E968E] mt-2">
            Technologies and engineering domains I work with across full-stack, backend, and AI systems.
          </p>

          {/* Clean Category Switcher */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
            {skillGroups.map((group) => {
              const active = group.id === activeTab;
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveTab(group.id)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-[4px] border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#E2632A] border-[#E2632A] text-white'
                      : 'bg-transparent border-white/10 text-[#9E968E] hover:border-[#E2632A]/60 hover:text-[#F5F3F0]'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 6-column centered monochrome white icon + label grid (exact match to img-1) */}
        <motion.div
          key={currentGroup.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-y-7 gap-x-5 pt-2"
        >
          {currentGroup.items.map((skill) => {
            const Icon = iconMap[skill.icon] || FaCode;
            return (
              <div
                key={skill.name}
                className="group flex flex-col items-center text-center gap-3 select-none"
              >
                <div className="w-11 h-11 flex items-center justify-center text-[#F5F3F0] group-hover:text-[#E2632A] group-hover:scale-110 transition-all duration-300">
                  <Icon size={30} />
                </div>
                <span className="text-[11px] sm:text-xs font-medium text-[#A69F97] group-hover:text-[#F5F3F0] transition-colors duration-300">
                  {skill.name}
                </span>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
