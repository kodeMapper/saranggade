"use client";
import { motion, useScroll, useSpring, useTransform, useMotionValue, useVelocity, useAnimationFrame } from 'framer-motion';
import { useRef, useState } from 'react';
import styles from './Skills.module.css';
import GradientOrbs from './GradientOrbs';
import StarsBackground from './StarsBackground';
import ShootingStars from './ShootingStars';

// Utility to wrap a number between a range
const wrap = (min, max, v) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

import { Code2 } from 'lucide-react';

const getSkillSlug = (skill) => {
  const map = {
    // Core Languages
    "JavaScript": "javascript",
    "Node": "nodedotjs",
    "Express": "express",
    "HTML": "html5",
    "CSS": "css3",
    "Bootstrap": "bootstrap",
    "Python": "python",
    "Java": "java",
    "C": "c",
    "PHP": "php",
    "MySQL": "mysql",
    
    // Tools
    "VS Code": "visualstudiocode",
    "Eclipse": "eclipseide",
    "Intellij": "intellijidea",
    "MIT App Inventor": "android", 
    "Postman": "postman",
    "MongoDB": "mongodb",
    "Supabase": "supabase",
    "StarUML": "uml",
    
    // Frameworks/Platforms
    "Vercel": "vercel",
    "Git": "git",
    "GitHub": "github",
    "MS Power BI": "powerbi",
    "Tableau": "tableau",
    "Star UML": "uml", 
    "Render": "render",
    
    // LinkedIn skills (cleaned names)
    "Business Intelligence": "powerbi",
    "Business Intelligence Tools": "powerbi",
    "Data Modeling": "databricks",
    "Raspberry Pi": "raspberrypi",
    "IoT": "arduino",
    "API": "fastapi",
    "Project Management": "trello",
    "C Programming": "c",
    "Data Warehousing": "amazonredshift",
    "Software Development": "codersrank"
  };
  return map[skill] || skill.toLowerCase().replace(/[\s\.]/g, '');
};

const SkillTag = ({ skill }) => {
  const [error, setError] = useState(false);
  const slug = getSkillSlug(skill);
  
  // Explicit local overrides for downloaded icons
  const localMap = {
      "Java": "/images/skills/java.svg",
      "VS Code": "/images/skills/vscode.svg",
      "Tableau": "/images/skills/tableau.svg",
      "CSS": "/images/skills/css.svg",
      "MS Power BI": "/images/skills/powerbi.svg"
  };

  const iconUrl = localMap[skill] || `https://cdn.simpleicons.org/${slug}`;

  return (
    <div className={styles.tag}>
      {!error ? (
        <img 
            src={iconUrl} 
            alt={skill} 
            className={styles.icon} 
            onError={() => setError(true)} 
        />
      ) : (
        <Code2 size={24} className={styles.iconFallback} />
      )}
      <span>{skill}</span>
    </div>
  );
};

function ParallaxMarquee({ children, baseVelocity = 100 }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400
  });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false
  });

  const [isHovered, setIsHovered] = useState(false);
  
  // Magic number for spacing
  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

  const directionFactor = useRef(1);
  
  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);

    // If scrolling, add velocity
    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();

    // Smooth Slow Down on Hover logic
    if (isHovered) {
        // Slow down factor (0.2 means 5x slower)
        moveBy *= 0.2; 
    }

    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div 
        className={styles.parallax} 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
    >
      <motion.div className={styles.scroller} style={{ x }}>
        {children}
        {children}
        {children}
        {children}
      </motion.div>
    </div>
  );
}

const ROW_COUNT = 5;
// Alternating sign = alternating direction; magnitudes vary slightly for a parallax feel
const ROW_SPEEDS = [-0.5, 0.4, -0.35, 0.45, -0.3];

// Splits items into `count` contiguous groups whose sizes differ by at most one
const splitEvenly = (items, count) => {
  const base = Math.floor(items.length / count);
  const extra = items.length % count;
  let start = 0;
  return Array.from({ length: count }, (_, i) => {
    const size = base + (i < extra ? 1 : 0);
    const group = items.slice(start, start + size);
    start += size;
    return group;
  });
};

const Skills = ({ data }) => {
  const { languages, tools, frameworks } = data.skills;
  const allSkills = [...new Set([...languages, ...tools, ...frameworks])];
  const rows = splitEvenly(allSkills, ROW_COUNT);

  return (
    <section className={styles.skills}>
      {/* Background Animations - layered for cosmic effect */}
      <div className={styles.animationBg}>
        <GradientOrbs />
        {/* <StarsBackground starDensity={0.0003} /> */}
        <ShootingStars 
          minSpeed={15} 
          maxSpeed={35} 
          minDelay={800} 
          maxDelay={2500}
          starWidth={15}
          starHeight={2}
        />
      </div>

      <h2 className={styles.title}>SKILLS</h2>
      
      <div className={styles.fixedContainer}>
        {rows.map((row, rowIndex) => (
            <ParallaxMarquee key={rowIndex} baseVelocity={ROW_SPEEDS[rowIndex]}>
                {row.map((skill) => (
                    <span key={skill} className={styles.wrapper}>
                        <SkillTag skill={skill} />
                    </span>
                ))}
            </ParallaxMarquee>
        ))}
      </div>
    </section>
  );
};

export default Skills;
