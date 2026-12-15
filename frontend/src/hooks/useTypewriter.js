import { useEffect, useState } from 'react';

// Types out each phrase, pauses, deletes it, then moves to the next one.
// Respects prefers-reduced-motion by showing the first phrase in full.
const useTypewriter = (phrases, { typeSpeed = 65, deleteSpeed = 35, pause = 1700 } = {}) => {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const reduceMotion =
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (!phrases.length) return undefined;
    if (reduceMotion) {
      setText(phrases[0]);
      return undefined;
    }

    const current = phrases[index % phrases.length];
    let delay = deleting ? deleteSpeed : typeSpeed;

    if (!deleting && text === current) {
      delay = pause;
    }

    const timer = setTimeout(() => {
      if (!deleting && text === current) {
        setDeleting(true);
      } else if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => (i + 1) % phrases.length);
      } else {
        const next = deleting ? current.slice(0, text.length - 1) : current.slice(0, text.length + 1);
        setText(next);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, phrases, typeSpeed, deleteSpeed, pause, reduceMotion]);

  return text;
};

export default useTypewriter;
