"use client";

import {
  Gavel,
  FileText,
  CheckSquare,
  DollarSign,
  Calendar,
  Users,
} from "lucide-react";
import FloatingCard from "./FloatingCard";

export default function FloatingElements() {
  return (
    <div className="relative w-full h-full min-h-[600px]">
      {/* Blurred background blobs */}
      <div className="absolute top-20 right-20 w-64 h-64 bg-blue-300/30 dark:bg-blue-600/20 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-20 left-20 w-80 h-80 bg-purple-300/20 dark:bg-purple-600/15 rounded-full blur-3xl animate-float-delayed" />
      
      {/* Floating Cards */}
      <FloatingCard
        color="blue"
        rotation={-8}
        icon={DollarSign}
        label="Billing"
        position={{ top: "15%", left: "10%" }}
        delay={0.2}
      />

      <FloatingCard
        color="orange"
        rotation={12}
        icon={Gavel}
        label="Matters"
        position={{ top: "8%", right: "25%" }}
        delay={0.3}
      />

      <FloatingCard
        color="dark"
        rotation={-5}
        icon={CheckSquare}
        label="Tasks"
        position={{ top: "35%", left: "5%" }}
        delay={0.4}
      />

      <FloatingCard
        color="purple"
        rotation={8}
        icon={FileText}
        label="Documents"
        position={{ top: "55%", right: "30%" }}
        delay={0.5}
      />

      <FloatingCard
        color="green"
        rotation={-10}
        icon={Calendar}
        label="Calendar"
        position={{ bottom: "20%", left: "15%" }}
        delay={0.6}
      />

      <FloatingCard
        color="blue"
        rotation={6}
        icon={Users}
        label="Clients"
        position={{ bottom: "10%", right: "20%" }}
        delay={0.7}
      />

      {/* John Doe - Portal Card (unique variant) */}
      <FloatingCard
        color="dark"
        rotation={-3}
        position={{ top: "45%", right: "10%" }}
        delay={0.8}
        variant="portal"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-bold text-sm">
            JD
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-sm">John Doe</span>
            <span className="text-xs text-gray-300">Portal Access</span>
          </div>
        </div>
      </FloatingCard>
    </div>
  );
}
