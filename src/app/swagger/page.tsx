"use client";
import React, { useEffect, useRef } from "react";

const SWAGGER_UI_CDN =
  "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.18.3/swagger-ui-bundle.min.js";
const SWAGGER_UI_CSS =
  "https://cdnjs.cloudflare.com/ajax/libs/swagger-ui/4.18.3/swagger-ui.min.css";

export default function SwaggerPage() {
  const swaggerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load CSS
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = SWAGGER_UI_CSS;
    document.head.appendChild(link);

    // Load JS
    const script = document.createElement("script");
    script.src = SWAGGER_UI_CDN;
    script.onload = () => {
      // @ts-ignore
      window.SwaggerUIBundle({
        url: "/api/swagger",
        dom_id: "#swagger-ui",
      });
    };
    document.body.appendChild(script);
  }, []);

  return <div id="swagger-ui" ref={swaggerRef} />;
}
