import { useState, useEffect } from "react";

const roles = ["Frontend Developer", "Backend Developer"];

export default function Typewriter() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[index];
    const isComplete = !isDeleting && text === current;
    const isEmpty = isDeleting && text === "";
    const delay = isComplete ? 1000 : isDeleting ? 70 : 120;

    const timer = setTimeout(() => {
      if (isComplete) {
        setIsDeleting(true);
      } else if (isEmpty) {
        setIsDeleting(false);
        setIndex((previous) => (previous + 1) % roles.length);
      } else {
        setText(isDeleting ? current.substring(0, text.length - 1) : current.substring(0, text.length + 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, isDeleting, index]);

  return (
    <span className="role-text" aria-label={roles[index]}>
      {text}<span className="cursor" aria-hidden="true">|</span>
    </span>
  );
}
