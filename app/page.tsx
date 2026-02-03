"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LoaderIcon } from "lucide-react";
import { cn } from "@/lib/utils";

function Spinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <LoaderIcon
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  );
}

const Page = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    if (loading) return;

    setLoading(true);

    setTimeout(() => {
      router.push("/dashboard");
    }, 100); // ⏳ ৫ সেকেন্ড
  };

  return (
    <div className="flex items-center justify-center min-h-screen">
      <button
        onClick={handleClick}
        disabled={loading}
        className="flex items-center bg-green-700 px-6 py-4 text-white hover:bg-green-700/80 rounded-md disabled:opacity-70 hover:cursor-pointer transition"
      >
        {loading && <Spinner />}
        <span className={loading ? "ms-2" : ""}>
          {loading ? "Loading..." : "Go Dashboard"}
        </span>
      </button>
    </div>
  );
};

export default Page;
