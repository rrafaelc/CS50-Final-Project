import next from "eslint-config-next";

const config = [
  { ignores: [".next/**", "out/**", "build/**", "next-env.d.ts"] },
  ...next,
  { rules: { "react-hooks/set-state-in-effect": "warn" } },
];

export default config;
