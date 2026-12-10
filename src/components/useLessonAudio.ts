"use client";

import { useEffect, useState } from "react";
import type { Language } from "@/lib/types";

export function useLessonAudio(language: Language, cue: string | number) {
  const [audioError, setAudioError] = useState(false);

  useEffect(() => () => window.speechSynthesis?.cancel(), [cue]);

  const speak = (text: string, rate = 1) => {
    if (!window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
      setAudioError(true);
      return;
    }
    setAudioError(false);
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "mandarin" ? "zh-CN" : "zh-TW";
    utterance.rate = rate;
    utterance.onerror = event => {
      if (event.error !== "canceled" && event.error !== "interrupted") setAudioError(true);
    };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  };

  return { audioError, clearAudioError: () => setAudioError(false), speak };
}
