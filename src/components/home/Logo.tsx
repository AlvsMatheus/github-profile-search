import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

const Logo = () => {

  const containerRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {

      const tl = gsap.timeline();

      tl.from(".logo", {
        opacity: 0,
        duration: 0.6
      })
      .from(".perfil", {
        opacity: 0,
        duration: 0.6
      })
      .from(".github", {
        opacity: 0,
        x: -40,
        duration: 0.6,
        ease: "power2.out",
      });

    }, containerRef);

    return () => ctx.revert();

  }, []);

  return (
    <section
      ref={containerRef}
      className="flex justify-center items-center gap-2"
    >
      <img
        className="logo h-10 md:h-14"
        src="/icons/icon_github.png"
        alt="github icon"
      />

      <h1 className="perfil text-white text-4xl md:text-5xl">
        Perfil
      </h1>

      <img 
        className="h-7 md:h-10 github"
        src="/elements/github_title.png" 
        alt="github logo title" />

    </section>
  );
};

export default Logo;