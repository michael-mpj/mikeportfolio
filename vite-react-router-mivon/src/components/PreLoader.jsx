import { useEffect, useRef, useState } from "react";

export function PreLoader() {
  const [isLoaded, setIsLoaded] = useState(false);
  /** @type {import("react").MutableRefObject<SVGPathElement | null>} */
  const progressPathRef = useRef(null);
  /** @type {import("react").MutableRefObject<HTMLDivElement | null>} */
  const progressWrapRef = useRef(null);
  /** @type {import("react").MutableRefObject<HTMLDivElement | null>} */
  const cursorRef = useRef(null);

  useEffect(() => {
    const loaderTimer = window.setTimeout(() => {
      setIsLoaded(true);
    }, 800);

    return () => {
      window.clearTimeout(loaderTimer);
    };
  }, []);

  useEffect(() => {
    const progressPath = progressPathRef.current;
    const progressWrap = progressWrapRef.current;

    if (!progressPath || !progressWrap) {
      return;
    }

    const pathLength = progressPath.getTotalLength();
    progressPath.style.transition = "none";
    progressPath.style.strokeDasharray = `${pathLength} ${pathLength}`;
    progressPath.style.strokeDashoffset = `${pathLength}`;
    progressPath.getBoundingClientRect();
    progressPath.style.transition = "stroke-dashoffset 10ms linear";

    const updateProgress = () => {
      const scroll = window.scrollY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = pathLength - (scroll * pathLength) / Math.max(height, 1);
      progressPath.style.strokeDashoffset = `${progress}`;

      if (scroll > 150) {
        progressWrap.classList.add("active-progress");
      } else {
        progressWrap.classList.remove("active-progress");
      }
    };

    /** @param {MouseEvent} event */
    const scrollToTop = (event) => {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    progressWrap.addEventListener("click", scrollToTop);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      progressWrap.removeEventListener("click", scrollToTop);
    };
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;

    if (!cursor) {
      return;
    }

    /** @param {MouseEvent} event */
    const updateCursorPosition = (event) => {
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
    };

    /** @type {NodeListOf<HTMLElement>} */
    const pointerTargets = document.querySelectorAll("a, button, .cursor-pointer");

    const activateCursor = () => {
      cursor.classList.add("cursor-active");
    };

    const deactivateCursor = () => {
      cursor.classList.remove("cursor-active");
    };

    pointerTargets.forEach((target) => {
      target.addEventListener("mouseenter", activateCursor);
      target.addEventListener("mouseleave", deactivateCursor);
    });

    window.addEventListener("mousemove", updateCursorPosition);

    return () => {
      window.removeEventListener("mousemove", updateCursorPosition);
      pointerTargets.forEach((target) => {
        target.removeEventListener("mouseenter", activateCursor);
        target.removeEventListener("mouseleave", deactivateCursor);
      });
    };
  }, []);

  return (
    <>
      {!isLoaded ? (
        <div className="loader-wrap" aria-hidden={isLoaded}>
          <svg viewBox="0 0 1000 1000" preserveAspectRatio="none">
            <path id="svg" d="M0,1005S175,995,500,995s500,5,500,5V0H0Z"></path>
          </svg>

          <div className="loader-wrap-heading">
            <div className="load-text">
              <span>L</span>
              <span>o</span>
              <span>a</span>
              <span>d</span>
              <span>i</span>
              <span>n</span>
              <span>g</span>
            </div>
          </div>
        </div>
      ) : null}

      <div className="cursor" ref={cursorRef}></div>
      <div className="blur-div"></div>

      <div className="progress-wrap cursor-pointer" ref={progressWrapRef}>
        <svg
          className="progress-circle svg-content"
          width="100%"
          height="100%"
          viewBox="-1 -1 102 102"
        >
          <path ref={progressPathRef} d="M50,1 a49,49 0 0,1 0,98 a49,49 0 0,1 0,-98" />
        </svg>
      </div>
    </>
  );
}
