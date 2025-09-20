import React from "react";
import StatusBadge from "./StatusBadge";

export default function ProjectCard({ title, description, status }) {
  return (
    <div className="p-6 bg-white rounded-2xl shadow-md hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between min-h-[180px]">
      <div>
        <h3 className="font-bold text-xl text-gray-800">{title}</h3>
        <p className="text-base text-gray-600 mt-2">{description}</p>
      </div>
      <div className="mt-4">
        <StatusBadge status={status} />
      </div>
    </div>
  );
}
