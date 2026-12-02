import type { ComponentType, SVGProps } from "react";
import { Aspnet } from "@/components/ui/svgs/aspnet";
import { Axum } from "@/components/ui/svgs/axum";
import { Bootstrap } from "@/components/ui/svgs/bootstrap";
import { CodeIgniter } from "@/components/ui/svgs/codeigniter";
import { Csharp } from "@/components/ui/svgs/csharp";
import { Docker } from "@/components/ui/svgs/docker";
import { Expressjs } from "@/components/ui/svgs/expressjs";
import { Flutter } from "@/components/ui/svgs/flutter";
import { Javascript } from "@/components/ui/svgs/javascript";
import { Laravel } from "@/components/ui/svgs/laravel";
import { Mysql } from "@/components/ui/svgs/mysql";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { PHP } from "@/components/ui/svgs/php";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Python } from "@/components/ui/svgs/python";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { Rust } from "@/components/ui/svgs/rust";
import { Tailwindcss } from "@/components/ui/svgs/tailwindcss";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Vuejs } from "@/components/ui/svgs/vuejs";

export type TechIconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export type TechnologyTag =
  | string
  | {
      name: string;
      icon?: TechIconComponent;
    };

const TECH_ICON_MAP: Record<string, TechIconComponent> = {
  aspnet: Aspnet,
  axum: Axum,
  bootstrap: Bootstrap,
  "c#": Csharp,
  csharp: Csharp,
  codeigniter: CodeIgniter,
  docker: Docker,
  express: Expressjs,
  expressjs: Expressjs,
  flutter: Flutter,
  javascript: Javascript,
  js: Javascript,
  laravel: Laravel,
  mysql: Mysql,
  next: NextjsIconDark,
  nextjs: NextjsIconDark,
  node: Nodejs,
  nodejs: Nodejs,
  php: PHP,
  postgres: Postgresql,
  postgresql: Postgresql,
  python: Python,
  react: ReactLight,
  reactjs: ReactLight,
  rust: Rust,
  tailwind: Tailwindcss,
  tailwindcss: Tailwindcss,
  ts: Typescript,
  typescript: Typescript,
  vue: Vuejs,
  vuejs: Vuejs,
};

function normalizeTechName(name: string): string {
  return name.trim().toLowerCase().replace(/[\s._-]+/g, "");
}

/** Looks up the matching SVG icon component for a technology name. */
export function getTechIcon(name: string): TechIconComponent | undefined {
  return TECH_ICON_MAP[normalizeTechName(name)];
}

/** Normalizes a string or `{ name, icon }` technology entry into a label and resolved icon. */
export function resolveTechnology(item: TechnologyTag): {
  name: string;
  icon?: TechIconComponent;
} {
  if (typeof item === "string") {
    return { name: item, icon: getTechIcon(item) };
  }
  return {
    name: item.name,
    icon: item.icon ?? getTechIcon(item.name),
  };
}
