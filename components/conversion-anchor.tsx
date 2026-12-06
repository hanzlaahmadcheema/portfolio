"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { track } from "@vercel/analytics";

type ConversionEvent = {
  audience: "recruiter" | "client";
  channel: "email" | "whatsapp" | "linkedin";
  placement: "hiring" | "contact";
};

type ConversionAnchorProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  conversion: ConversionEvent;
};

export function ConversionAnchor({ conversion, onClick, ...props }: ConversionAnchorProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    track("conversion_intent", conversion);
    onClick?.(event);
  };

  return <a {...props} onClick={handleClick} />;
}
