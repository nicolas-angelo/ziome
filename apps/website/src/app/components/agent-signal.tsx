"use client";
import { useEffect } from "react";
import { initAgentSignal } from "@/lib/agent-signal";
export function AgentSignal() {
  useEffect(() => {
    const canvas = document.getElementById("wake-canvas");
    const stage = document.getElementById("wake-stage");
    if (canvas && stage) return initAgentSignal(canvas, stage);
  }, []);
  return null;
}
