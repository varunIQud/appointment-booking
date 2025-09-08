"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { motion, useAnimate } from "motion/react";
import type { HTMLMotionProps } from "motion/react";
import { buttonVariants } from "./button";
import { Loader2, CheckCircle2, XCircle } from "lucide-react";

export type StateFullButtonStatusType =
  | "idle"
  | "loading"
  | "success"
  | "error";

interface StateFulButtonProps
  extends Omit<HTMLMotionProps<"button">, "onClick"> {
  className?: string;
  children: React.ReactNode;
  status: StateFullButtonStatusType;
  onClick?: () => Promise<void> | void; // allow async/normal clicks
}

export const StateFulButton = ({
  className,
  children,
  status = "idle",
  onClick,
  ...props
}: StateFulButtonProps) => {
  const [scope, animate] = useAnimate();
  const [internalStatus, setInternalStatus] =
    useState<StateFullButtonStatusType>(status);

  // keep external control in sync
  useEffect(() => {
    setInternalStatus(status);
  }, [status]);

  // animations
  useEffect(() => {
    const runAnimation = async () => {
      if (internalStatus === "loading") {
        await animate(
          ".loader",
          { width: "20px", scale: 1, display: "block" },
          { duration: 0.2 }
        );
      }

      if (internalStatus === "success") {
        await animate(
          ".loader",
          { width: 0, scale: 0, display: "none" },
          { duration: 0.2 }
        );
        await animate(
          ".check",
          { width: "20px", scale: 1, display: "block" },
          { duration: 0.2 }
        );
        await animate(
          ".check",
          { width: 0, scale: 0, display: "none" },
          { delay: 2, duration: 0.2 }
        );

        // reset to idle after delay
        setTimeout(() => setInternalStatus("idle"), 300);
      }

      if (internalStatus === "error") {
        await animate(
          ".loader",
          { width: 0, scale: 0, display: "none" },
          { duration: 0.2 }
        );
        await animate(
          ".error",
          { width: "20px", scale: 1, display: "block" },
          { duration: 0.2 }
        );
        await animate(
          ".error",
          { width: 0, scale: 0, display: "none" },
          { delay: 2, duration: 0.2 }
        );

        // reset to idle after delay
        setTimeout(() => setInternalStatus("idle"), 300);
      }
    };

    runAnimation();
  }, [internalStatus, animate]);

  // button styles
  const buttonClass =
    internalStatus === "error"
      ? buttonVariants({ variant: "destructive", size: "default" })
      : internalStatus === "success"
      ? cn(
          buttonVariants({ variant: "default", size: "default" }),
          "bg-green-600 hover:bg-green-700"
        )
      : buttonVariants({ variant: "default", size: "default" });

  return (
    <motion.button
      layout
      ref={scope}
      disabled={internalStatus === "loading"} // disable while loading
      className={cn(
        buttonClass,
        "flex min-w-[120px] cursor-pointer items-center gap-2",
        internalStatus === "loading" && "cursor-not-allowed opacity-70",
        className
      )}
      onClick={onClick}
      {...props}
    >
      <motion.div layout className="flex items-center gap-2">
        <Loader />
        <CheckIcon />
        <ErrorIcon />
        <motion.span className="flex items-center" layout>
          {children}
        </motion.span>
      </motion.div>
    </motion.button>
  );
};

const Loader = () => (
  <motion.div
    initial={{ scale: 0, width: 0, display: "none" }}
    style={{ display: "none" }}
    className="loader"
  >
    <Loader2 className="h-5 w-5 animate-spin text-white" />
  </motion.div>
);

const CheckIcon = () => (
  <motion.div
    initial={{ scale: 0, width: 0, display: "none" }}
    style={{ display: "none" }}
    className="check"
  >
    <CheckCircle2 className="h-5 w-5 text-white" />
  </motion.div>
);

const ErrorIcon = () => (
  <motion.div
    initial={{ scale: 0, width: 0, display: "none" }}
    style={{ display: "none" }}
    className="error"
  >
    <XCircle className="h-5 w-5 text-white" />
  </motion.div>
);
