import { useRef } from "react";
import { useIntersectionObserver } from "./use-intersection-observer";

export function useTimelineItemAnimation(delay: number = 0, isOdd: boolean = false) {
  const { elementRef, isVisible } = useIntersectionObserver({ threshold: 0.2 });

  const animationClasses = `transition-all duration-700 ease-out ${
    isVisible ? 'opacity-100 translate-y-0 translate-x-0' : 'opacity-0 ' + (isOdd ? 'translate-x-full' : '-translate-x-full')
  }`;

  const animationStyle = {
    transitionDelay: isVisible ? `${delay}ms` : '0ms'
  };

  return { elementRef, animationClasses, animationStyle, isVisible };
}
