import React, { useState, useEffect, useRef } from "react";
import { useHomepage } from "@/contexts/HomepageContext";

/**
 * Auto-rotating banner carousel for homepage (FR-04)
 * Auto-advances every 4 seconds with smooth transitions
 */
export function Banner() {
  const { banners, isLoading } = useHomepage();
  const [active, setActive] = useState(0);
  const timerRef = useRef<number>();

  useEffect(() => {
    if (banners.length <= 1) return;
    timerRef.current = window.setInterval(() => {
      setActive((i) => (i + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timerRef.current);
  }, [banners.length]);

  if (isLoading) {
    return (
      <div
        className="skeleton"
        style={{ height: 160, margin: "12px 16px", borderRadius: 16 }}
      />
    );
  }

  if (banners.length === 0) return null;

  return (
    <div
      id="banner-carousel"
      style={{ margin: "12px 16px", position: "relative", borderRadius: 16, overflow: "hidden" }}
    >
      {/* Slides */}
      <div
        style={{
          display: "flex",
          transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1)",
          transform: `translateX(-${active * 100}%)`,
        }}
      >
        {banners.map((b) => (
          <div
            key={b.id}
            style={{
              minWidth: "100%",
              height: 160,
              flexShrink: 0,
              position: "relative",
              cursor: "pointer",
            }}
            onClick={() => {/* Deep link navigation */}}
          >
            <img
              src={b.imageUrl}
              alt={b.title}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              loading="lazy"
            />
            {/* Gradient overlay */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 60%)",
              }}
            />
            <p
              style={{
                position: "absolute",
                bottom: 12,
                left: 14,
                right: 14,
                color: "#fff",
                fontSize: 13,
                fontWeight: 600,
                margin: 0,
                textShadow: "0 1px 4px rgba(0,0,0,0.5)",
              }}
            >
              {b.title}
            </p>
          </div>
        ))}
      </div>

      {/* Dots indicator */}
      {banners.length > 1 && (
        <div
          style={{
            position: "absolute",
            bottom: 8,
            right: 12,
            display: "flex",
            gap: 5,
          }}
        >
          {banners.map((_, i) => (
            <button
              key={i}
              id={`banner-dot-${i}`}
              onClick={() => setActive(i)}
              style={{
                width: i === active ? 18 : 6,
                height: 6,
                borderRadius: 3,
                border: "none",
                background: i === active ? "#ffffff" : "rgba(255,255,255,0.5)",
                padding: 0,
                cursor: "pointer",
                transition: "width 0.3s ease, background 0.3s ease",
              }}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
