/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import ParallaxBackground from "./components/ParallaxBackground";

export default function App() {
  const textContent = "Flea-Market-001 是一个很牛逼的东西你知道不。Flea-Market-001 是一个很牛逼的东西你知道不。Flea-Market-001 是一个很牛逼的东西你知道不。Flea-Market-001 是一个很牛逼的东西你知道不。";

  // Responsive units based on 1440px width
  const vw = (px: number) => `${(px / 1440) * 100}vw`;

  const images = [
    "https://picsum.photos/seed/flea1/576/324",
    "https://picsum.photos/seed/flea2/576/324",
    "https://picsum.photos/seed/flea3/576/324",
    "https://picsum.photos/seed/flea4/576/324",
    "https://picsum.photos/seed/flea5/576/324",
  ];

  // Duplicate images for seamless infinite scroll
  const scrollImages = [...images, ...images, ...images];

  const [isHovered, setIsHovered] = useState(false);
  const [specialState, setSpecialState] = useState({
    F: { font: "inherit", style: "normal", color: "inherit" },
    M: { font: "inherit", style: "normal", color: "inherit" }
  });

  const colors = ["#e50065", "#63d740", "#0091b3"];

  // Custom Cursor State
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [cursorColor, setCursorColor] = useState(colors[Math.floor(Math.random() * colors.length)]);
  const [isClicked, setIsClicked] = useState(false);
  const [isIdle, setIsIdle] = useState(false);

  const [isMenuAnimating, setIsMenuAnimating] = useState(false);
  const [isMenuToggled, setIsMenuToggled] = useState(false);
  const menuRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuToggled(false);
      }
    };

    window.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    let idleTimer: any;

    const resetIdleTimer = () => {
      setIsIdle(false);
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        setIsIdle(true);
      }, 5500);
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      resetIdleTimer();
    };
    const handleMouseDown = () => {
      setIsClicked(true);
      resetIdleTimer();
    };
    const handleMouseUp = () => {
      setIsClicked(false);
      // Pick a new color from the other two
      const remainingColors = colors.filter(c => c !== cursorColor);
      setCursorColor(remainingColors[Math.floor(Math.random() * remainingColors.length)]);
      resetIdleTimer();
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    // Initial timer start
    resetIdleTimer();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      clearTimeout(idleTimer);
    };
  }, [cursorColor]);

  const fontConfigs = [
    { font: "'Brush Script MT', cursive", style: "normal" },
    { font: "Zapfino, 'Apple Chancery', cursive", style: "normal" },
    { font: "'Snell Roundhand', cursive", style: "normal" },
    { font: "Luminari, fantasy", style: "normal" },
    { font: "'Old English Text MT', serif", style: "normal" },
    { font: "Papyrus, fantasy", style: "normal" },
    { font: "'Comic Sans MS', cursive", style: "normal" },
    { font: "'Bradley Hand', cursive", style: "normal" },
    { font: "'Marker Felt', fantasy", style: "normal" },
    { font: "'Chalkboard SE', cursive", style: "normal" },
    { font: "'Party LET', fantasy", style: "normal" },
    { font: "'Savoye LET', cursive", style: "normal" },
    { font: "Trattatello, fantasy", style: "normal" },
    { font: "Georgia, serif", style: "italic" },
    { font: "Baskerville, serif", style: "italic" },
    { font: "'Palatino Linotype', serif", style: "italic" }
  ];

  useEffect(() => {
    let interval: any;
    if (isHovered) {
      // 初始切换一次
      const triggerChange = () => {
        setSpecialState({
          F: { 
            ...fontConfigs[Math.floor(Math.random() * fontConfigs.length)], 
            color: colors[Math.floor(Math.random() * colors.length)] 
          },
          M: { 
            ...fontConfigs[Math.floor(Math.random() * fontConfigs.length)], 
            color: colors[Math.floor(Math.random() * colors.length)] 
          }
        });
      };
      
      triggerChange();
      interval = setInterval(triggerChange, 2500); // 0.5s 切换 + 2s 停留
    } else {
      setSpecialState({
        F: { font: "inherit", style: "normal", color: "inherit" },
        M: { font: "inherit", style: "normal", color: "inherit" }
      });
    }
    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <div className="relative w-full min-h-screen bg-transparent text-black selection:bg-black selection:text-white overflow-hidden cursor-none">
      <ParallaxBackground 
        imageUrl="/bg.png"
        depthMapUrl="/bgdep.png"
        threshold={0.04}
      />
      {/* Custom Cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] flex items-center justify-center"
        animate={{
          x: mousePos.x,
          y: mousePos.y,
          width: isClicked ? vw(32) : vw(16),
          height: isClicked ? vw(32) : vw(16),
          ...(isIdle && !isClicked ? {
            x: [mousePos.x, mousePos.x - 25, mousePos.x + 25, mousePos.x],
            y: [mousePos.y, mousePos.y - 50, mousePos.y, mousePos.y - 50, mousePos.y, mousePos.y - 50, mousePos.y],
          } : {})
        }}
        transition={{
          x: isIdle && !isClicked ? {
            duration: 0.8,
            repeat: Infinity,
            repeatDelay: 1.5,
            times: [0, 0.33, 0.66, 1],
            ease: "linear"
          } : { type: "spring", damping: 40, stiffness: 800, restDelta: 0.001, mass: 0.5 },
          y: isIdle && !isClicked ? {
            duration: 0.8,
            repeat: Infinity,
            repeatDelay: 1.5,
            times: [0, 0.16, 0.33, 0.5, 0.66, 0.83, 1],
            ease: ["easeOut", "easeIn", "easeOut", "easeIn", "easeOut", "easeIn"]
          } : { type: "spring", damping: 40, stiffness: 800, restDelta: 0.001, mass: 0.5 },
          width: { duration: 0 },
          height: { duration: 0 }
        }}
        style={{
          translateX: "-50%",
          translateY: "-50%",
        }}
      >
        <motion.svg
          viewBox="0 0 32 32"
          className="w-full h-full overflow-visible"
          initial={false}
        >
          <motion.path
            animate={{
              // Both paths now have exactly 16 points for perfect morphing
              d: isClicked 
                ? "M16 0 L19.37 7.87 L27.31 4.69 L24.13 12.63 L32 16 L24.13 19.37 L27.31 27.31 L19.37 24.13 L16 32 L12.63 24.13 L4.69 27.31 L7.87 19.37 L0 16 L7.87 12.63 L4.69 4.69 L12.63 7.87 Z" 
                : "M16 0 L22.12 1.22 L27.31 4.69 L30.78 9.88 L32 16 L30.78 22.12 L27.31 27.31 L22.12 30.78 L16 32 L9.88 30.78 L4.69 27.31 L1.22 22.12 L0 16 L1.22 9.88 L4.69 4.69 L9.88 1.22 Z"
            }}
            fill={cursorColor}
            transition={{ 
              d: { duration: 0 },
              fill: { duration: 0 }
            }}
          />
        </motion.svg>
      </motion.div>

      {/* Grain Overlay */}
      <div className="grain-overlay" />

      {/* Top Navigation / Info Section */}
      <div className="relative z-10 w-full" style={{ height: vw(810) }}>
        
        {/* Top Navigation Group: Menu + Paragraphs */}
        <div 
          className="absolute flex items-start"
          style={{ 
            top: vw(16), 
            left: vw(647),
            right: vw(16),
            gap: vw(16)
          }}
        >
          {/* MENU Button */}
          <motion.button 
            ref={menuRef}
            onClick={() => setIsMenuToggled(!isMenuToggled)}
            onMouseEnter={() => setIsMenuAnimating(true)}
            animate={{ 
              borderTopLeftRadius: isMenuToggled ? vw(8) : 0,
              borderBottomRightRadius: isMenuToggled ? vw(8) : 0,
              width: isMenuToggled ? vw(325) : vw(65),
              marginLeft: isMenuToggled ? vw(-260) : 0
            }}
            whileHover={{ 
              borderTopLeftRadius: vw(8),
              borderBottomRightRadius: vw(8)
            }}
            transition={{ 
              duration: 0.5, 
              ease: [0.22, 1, 0.36, 1] 
            }}
            className="bg-black/5 backdrop-blur-md relative cursor-none shadow-sm font-helvetica-bold flex-shrink-0 overflow-hidden"
            style={{ 
              width: vw(65), 
              height: vw(49),
              borderTopLeftRadius: 0,
              borderBottomRightRadius: 0
            }}
          >
            {/* Sub-menu items - Sliding Layer */}
            <motion.div 
              initial={false}
              animate={{ 
                x: isMenuToggled ? 0 : vw(-260),
                opacity: isMenuToggled ? 1 : 0
              }}
              transition={{ 
                x: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.3, delay: isMenuToggled ? 0.1 : 0 }
              }}
              className="absolute left-0 top-0 bottom-0 flex items-center z-10"
              style={{ width: vw(260) }}
            >
              {['TALK', 'PRINT', 'ABOUT', 'WORK'].map((label) => (
                <motion.div 
                  key={label}
                  onClick={(e) => e.stopPropagation()}
                  whileHover="hover"
                  className="relative flex-1 h-full flex items-center justify-center border-r border-black/5"
                >
                  <motion.span 
                    variants={{
                      hover: { rotate: 0 }
                    }}
                    initial={{ rotate: -33 }}
                    animate={{ rotate: -33 }}
                    transition={{ duration: 0.3, ease: "backOut" }}
                    className="text-[0.8vw] tracking-widest z-10"
                  >
                    {label}
                  </motion.span>
                  <motion.div 
                    variants={{
                      hover: { opacity: 1 }
                    }}
                    initial={{ opacity: 0 }}
                    className="absolute inset-0 bg-black/5 pointer-events-none"
                  />
                </motion.div>
              ))}
            </motion.div>

            {/* MENU text - Top Layer */}
            <div 
              className="absolute right-0 top-0 bottom-0 z-20 flex items-center justify-center bg-black/5 backdrop-blur-md flex-shrink-0" 
              style={{ width: vw(65) }}
            >
              <motion.span 
                initial={{ rotate: -33 }}
                animate={{
                  filter: isMenuAnimating ? ["blur(0px)", "blur(2px)", "blur(0px)"] : "blur(0px)",
                  rotate: isMenuToggled ? 0 : -33
                }}
                onAnimationComplete={() => setIsMenuAnimating(false)}
                transition={{ 
                  filter: { duration: 0.8, ease: "easeInOut" },
                  rotate: { duration: 0.4, ease: "backOut" }
                }}
                className="text-[0.8vw] tracking-widest"
              >
                MENU
              </motion.span>
            </div>
          </motion.button>

          {/* First Paragraph */}
          <div 
            className="font-noto text-justify overflow-hidden flex-shrink-0"
            style={{ 
              width: vw(340), 
              height: vw(65), 
              fontSize: vw(10.5),
              lineHeight: 1.4
            }}
          >
            {textContent}
          </div>

          {/* Second Paragraph */}
          <div 
            className="font-noto text-justify overflow-hidden flex-shrink-0"
            style={{ 
              width: vw(340), 
              height: vw(65), 
              fontSize: vw(10.5),
              lineHeight: 1.4
            }}
          >
            {textContent}
          </div>
        </div>

        {/* Bottom Group: Title and Images */}
        <div className="absolute bottom-0 left-0 w-full">
          {/* Large Title Section */}
          <div 
            className="overflow-visible flex items-end"
            style={{ 
              marginLeft: vw(20), 
              marginRight: vw(-1.5),
              marginBottom: vw(7),
              height: vw(180)
            }}
          >
            <motion.h1 
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
              className="font-condensed-black leading-[0.75] whitespace-nowrap w-full flex justify-center cursor-none"
              style={{ 
                fontSize: vw(210),
                transform: "scaleY(0.90)",
                transformOrigin: "left bottom",
                paddingBottom: vw(10),
                gap: vw(0) 
              }}
            >
              {"Flea-Market-001".split("").map((char, i) => {
                const isF = char === "F";
                const isM = char === "M";
                const isSpecial = isF || isM;
                const currentState = isF ? specialState.F : specialState.M;

                return (
                  <motion.span 
                    key={i}
                    initial={{ y: "20%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ 
                      duration: 1, 
                      delay: i * 0.02, 
                      ease: [0.16, 1, 0.3, 1] 
                    }}
                    style={{ 
                      display: "inline-block",
                      marginRight: i === 13 ? vw(-8) : 0,
                      position: "relative",
                      overflow: "visible",
                      zIndex: isF ? 50 : 1
                    }}
                  >
                    {isSpecial ? (
                      <span className="relative inline-block" style={{ verticalAlign: "bottom" }}>
                        {/* 占位符：不可见的原始字符，用于锁定宽度和位置 */}
                        <span className="invisible select-none" aria-hidden="true">
                          {char}
                        </span>
                        
                        {/* 动画层：绝对定位在占位符上方 */}
                        <div className="absolute inset-0 flex items-center justify-center overflow-visible">
                          <AnimatePresence mode="popLayout">
                            <motion.span
                              key={currentState.font + currentState.style + currentState.color}
                              initial={{ y: "100%", opacity: 0 }}
                              animate={{ y: "0%", opacity: 1 }}
                              exit={{ y: "-100%", opacity: 0 }}
                              transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                              style={{ 
                                fontFamily: currentState.font,
                                fontStyle: currentState.style,
                                color: currentState.color,
                                display: "inline-block",
                                whiteSpace: "nowrap"
                              }}
                            >
                              {char}
                            </motion.span>
                          </AnimatePresence>
                        </div>
                      </span>
                    ) : (
                      char
                    )}
                  </motion.span>
                );
              })}
            </motion.h1>
          </div>

          {/* Infinite Image Carousel */}
          <div className="relative w-full overflow-hidden" style={{ paddingBottom: vw(16) }}>
            <motion.div 
              className="flex" 
              style={{ gap: vw(16) }}
              animate={{ x: [0, `calc(-${vw(288 * images.length)} - ${vw(16 * images.length)})`] }}
              transition={{ 
                duration: 20, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              {scrollImages.map((src, i) => (
                <div
                  key={i}
                  className="flex-shrink-0 bg-black/5 group relative"
                  style={{ 
                    width: vw(288), 
                    height: vw(162),
                    borderTopLeftRadius: vw(8),
                    borderBottomRightRadius: vw(8),
                    overflow: "hidden"
                  }}
                >
                  <img 
                    src={src} 
                    alt={`Project ${i + 1}`} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Decorative elements to match the "dirty" look of the scan */}
      <div className="fixed top-[10vw] left-[20vw] w-[0.1vw] h-[0.1vw] bg-black rounded-full opacity-20" />
      <div className="fixed bottom-[20vw] right-[30vw] w-[0.05vw] h-[0.05vw] bg-black rounded-full opacity-30" />
      <div className="fixed top-[30vw] left-[10vw] w-[0.05vw] h-[0.05vw] bg-black rounded-full opacity-10" />
    </div>
  );
}
