import React from "react";
import Typewriter from "typewriter-effect";
import { useLanguage } from "../../context/LanguageContext";

function Type() {
  const { lang, t } = useLanguage();

  return (
    <Typewriter
      key={lang}
      options={{
        strings: t.home.typeStrings,
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
