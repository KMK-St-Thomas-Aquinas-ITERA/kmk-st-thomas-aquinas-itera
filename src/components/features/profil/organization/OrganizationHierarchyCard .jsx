import React, { memo } from "react";
import Image from "next/image";
import { generateSlug } from "@/lib/utils/seoHelpers";

const OrganizationHierarchyCard = memo(
  ({ member, type = "default", onClick }) => {
    if (!member) return null;

    const getCardClasses = () => {
      const baseClasses =
        "bg-white rounded-xl shadow-lg overflow-hidden transform transition-all hover:shadow-xl hover:scale-101 duration-200";

      switch (type) {
        case "chairman":
          return `${baseClasses} border-1 border-primary w-60 md:w-80 mx-auto`;
        case "secretary-general":
          return `${baseClasses} border-1 border-secondary w-60 md:w-72 mx-auto`;
        case "core-team":
          return `${baseClasses} border-1 border-tertiary w-full`;
        case "department-head":
          return `${baseClasses} border-1 border-primary w-full`;
        case "division-head":
          return `${baseClasses} border-1 border-secondary w-full`;
        case "staff":
          return `${baseClasses} border-1 border-gray-300 w-full`;
        default:
          return `${baseClasses} border-1 border-gray-300 w-full`;
      }
    };

    const getImageSize = () => {
      switch (type) {
        case "chairman":
          return "w-20 h-20 md:w-24 md:h-24";
        case "secretary-general":
          return "w-16 h-16 md:w-20 md:h-20";
        case "core-team":
        case "department-head":
          return "w-14 h-14 md:w-16 md:h-16";
        case "division-head":
          return "w-12 h-12 md:w-14 md:h-14";
        case "staff":
          return "w-10 h-10 md:w-12 md:h-12";
        default:
          return "w-10 h-10 md:w-12 md:h-12";
      }
    };

    const getImageBorderColor = () => {
      switch (type) {
        case "chairman":
          return "border-primary";
        case "secretary-general":
          return "border-secondary";
        case "core-team":
          return "border-tertiary";
        case "department-head":
          return "border-primary";
        case "division-head":
          return "border-secondary";
        case "staff":
          return "border-gray-300";
        default:
          return "border-gray-300";
      }
    };

    return (
      <div
        id={`person-${generateSlug(member.name)}`}
        className={getCardClasses()}
        onClick={onClick && member ? () => onClick(member) : undefined}
      >
    <div className={`flex items-center ${
      type === "chairman" ? "p-5 flex-col text-center" : "p-4"
    }`}>
          <div
            className={`relative ${getImageSize()} rounded-full overflow-hidden border-2 ${getImageBorderColor()} flex-shrink-0 ${
              type === "chairman" ? "mb-3 mx-auto" : "mr-4"
            }`}
          >
            <Image
              src={member.photo || "/avatar.png"}
              alt={member.name}
              fill
              loading="lazy"
              style={{ objectFit: "cover" }}
            />
          </div>
            <div className={`flex-1 min-w-0 ${type === "chairman" ? "text-center" : ""}`}>
            <h3 className="font-bold text-primary text-sm md:text-base">
              {member.name}
            </h3>
            <p className="text-gray-600 text-xs md:text-sm">
              {member.position}
            </p>
            {member.nim && (
              <p className="text-gray-500 text-xs">
                {member.nim} | {member.prodi}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }
);

OrganizationHierarchyCard.displayName = "OrganizationHierarchyCard";

export default OrganizationHierarchyCard;
