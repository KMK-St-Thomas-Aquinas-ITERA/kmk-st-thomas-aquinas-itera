import React, { memo } from "react";
import Image from "next/image";

const MemberCard = memo(({ member, type = "member", onClick }) => {
  const getBorderClass = () => {
    switch (type) {
      case "chairman":
        return "border-4 border-primary";
      case "head":
        return "border-3 border-secondary";
      case "member":
        return "border-2 border-tertiary";
      default:
        return "border-2 border-tertiary";
    }
  };

  const getContainerClass = () => {
    switch (type) {
      case "chairman":
        return "w-64 md:w-72 p-4 md:p-5";
      case "head":
        return "p-3 md:p-5";
      case "member":
        return "p-2.5 md:p-4";
      default:
        return "p-2.5 md:p-3";
    }
  };

  const getImageSize = () => {
    switch (type) {
      case "chairman":
        return "w-24 h-24 md:w-32 md:h-32";
      case "head":
        return "w-20 h-20 md:w-24 md:h-24";
      case "member":
        return "w-12 h-12 md:w-16 md:h-16";
      default:
        return "w-12 h-12 md:w-16 md:h-16";
    }
  };

  const getNameClass = () => {
    switch (type) {
      case "chairman":
        return "font-bold text-xl md:text-2xl text-primary";
      case "head":
        return "font-bold text-base md:text-xl text-primary";
      case "member":
        return "font-bold text-primary text-sm md:text-base";
      default:
        return "font-bold text-primary text-sm";
    }
  };

  return (
    <div
      className={`org-card bg-white rounded-xl shadow-md text-center transform cursor-pointer hover:-translate-y-2 hover:shadow-xl transition-all duration-300 ${getContainerClass()}`}
      onClick={(e) => onClick(e, member)}
    >
      <div
        className={`avatar-container mx-auto mb-2 md:mb-3 relative ${getImageSize()} rounded-full overflow-hidden ${getBorderClass()}`}
      >
        <Image
          src={member.photo}
          alt={member.name}
          fill
          sizes="(max-width: 768px) 100px, 200px"
          style={{ objectFit: "cover" }}
          loading="lazy"
        />
        {type === "head" && (
          <div className="avatar-ring absolute inset-0 border-2 border-secondary/30 rounded-full"></div>
        )}
      </div>
      <h3 className={getNameClass()}>{member.name}</h3>
      <p
        className={`text-gray-600 ${
          type === "chairman"
            ? "mb-1 font-medium text-sm md:text-base"
            : "text-xs md:text-sm mb-0.5 md:mb-1"
        }`}
      >
        {member.position}
      </p>
      <p
        className={`text-xs ${
          type === "member" && "hidden md:block"
        } text-gray-500`}
      >
        {member.contact}
      </p>
    </div>
  );
});

MemberCard.displayName = "MemberCard";

export default MemberCard;
