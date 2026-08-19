import { useState, useEffect, useRef } from "react";

export function useTypewriter(text, speed = 40) {
  const [displayed, setDisplayed] = useState("");
  const [isDone, setIsDone] = useState(false);
  const indexRef = useRef(0);
  const prevTextRef = useRef("");

  useEffect(() => {
    if (text !== prevTextRef.current) {
      prevTextRef.current = text;
      indexRef.current = 0;
      setDisplayed("");
      setIsDone(false);
    }
  }, [text]);

  useEffect(() => {
    if (isDone) return;

    const timer = setInterval(() => {
      if (indexRef.current < text.length) {
        indexRef.current += 1;
        setDisplayed(text.slice(0, indexRef.current));
      } else {
        setIsDone(true);
        clearInterval(timer);
      }
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed, isDone]);

  const skip = () => {
    indexRef.current = text.length;
    setDisplayed(text);
    setIsDone(true);
  };

  return { displayed, isDone, skip };
}
