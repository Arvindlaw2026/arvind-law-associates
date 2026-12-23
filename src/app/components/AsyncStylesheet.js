"use client";

import { useEffect, useRef, useState } from "react";

export default function AsyncStylesheet({ href }) {
  const [media, setMedia] = useState("print");
  const linkRef = useRef(null);

  useEffect(() => {
    if (linkRef.current?.sheet) {
      // If the stylesheet finished loading before React hydrated, onLoad won't fire.
      setMedia("all");
    }
  }, []);

  return (
    <>
      <link
        ref={linkRef}
        rel="stylesheet"
        href={href}
        media={media}
        onLoad={() => setMedia("all")}
      />
      <noscript>
        <link rel="stylesheet" href={href} />
      </noscript>
    </>
  );
}
