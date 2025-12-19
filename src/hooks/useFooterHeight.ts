import { useState, useEffect, useRef, RefObject } from "react";

export function useFooterHeight(): [RefObject<HTMLDivElement | null>, number] {
  const footerRef = useRef<HTMLDivElement>(null);
  const [footerHeight, setFooterHeight] = useState(0);

  useEffect(() => {
    const updateFooterHeight = () => {
      if (footerRef.current) {
        setFooterHeight(footerRef.current.offsetHeight);
      }
    };

    updateFooterHeight();
    window.addEventListener("resize", updateFooterHeight);

    const observer = new MutationObserver(updateFooterHeight);
    if (footerRef.current) {
      observer.observe(footerRef.current, {
        childList: true,
        subtree: true,
        attributes: true,
        characterData: true,
      });
    }

    return () => {
      window.removeEventListener("resize", updateFooterHeight);
      observer.disconnect();
    };
  }, []);

  return [footerRef, footerHeight];
}
