"use client";

import { getTodoByIdRx } from "@/lib/rx";
import { useRxValue } from "@effect-rx/rx-react";

export default function Page() {
  const result = useRxValue(getTodoByIdRx(1));
  return (
    <div>
      <pre>{JSON.stringify(result, null, 2)}</pre>
    </div>
  );
}
