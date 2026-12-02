import { cn } from "@/lib/utils";
import { motion, type Variants } from "motion/react";
import { useMemo } from "react";

type TextElement = "h1" | "h2" | "p" | "span" | "div";

interface BlurFadeTextProps {
  text: string;
  as?: TextElement;
  className?: string;
  variant?: {
    hidden: { y: number };
    visible: { y: number };
  };
  duration?: number;
  characterDelay?: number;
  delay?: number;
  yOffset?: number;
  animateByCharacter?: boolean;
}

const BlurFadeText = ({
  text,
  as = "span",
  className,
  variant,
  duration = 0.4,
  characterDelay = 0.03,
  delay = 0,
  yOffset = 8,
  animateByCharacter = false,
}: BlurFadeTextProps) => {
  const characters = useMemo(() => Array.from(text), [text]);

  if (animateByCharacter) {
    const Wrapper = as;
    return (
      <Wrapper className="flex">
        {characters.map((char, i) => {
          const charVariants: Variants = variant || {
            hidden: { y: -yOffset, opacity: 0, filter: "blur(8px)" },
            visible: { y: 0, opacity: 1, filter: "blur(0px)" },
          };
          return (
            <motion.span
              key={i}
              initial="hidden"
              animate="visible"
              variants={charVariants}
              transition={{
                duration,
                delay: delay + i * characterDelay,
                ease: "easeOut",
              }}
              className={cn("inline-block", className)}
              style={{ width: char.trim() === "" ? "0.2em" : "auto" }}
            >
              {char}
            </motion.span>
          );
        })}
      </Wrapper>
    );
  }

  const Tag = as;
  return (
    <div className="flex">
      <Tag
        className={cn("inline-block animate-blur-fade-in", className)}
        style={{
          animationDelay: `${delay}s`,
          animationDuration: `${duration}s`,
        }}
      >
        {text}
      </Tag>
    </div>
  );
};

export default BlurFadeText;
