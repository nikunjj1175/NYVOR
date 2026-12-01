"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function RouteProgress() {
  const pathname = usePathname();
  const [width, setWidth] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
    setWidth(72);
    const mid = setTimeout(() => setWidth(100), 180);
    const hide = setTimeout(() => {
      setVisible(false);
      setWidth(0);
    }, 520);
    return () => {
      clearTimeout(mid);
      clearTimeout(hide);
    };
  }, [pathname]);

  if (!visible) {
    return null;
  }

  return (
    <div
      className="progress-bar"
      style={{ width: `${width}%`, transition: "width 280ms ease" }}
    />
  );
}
