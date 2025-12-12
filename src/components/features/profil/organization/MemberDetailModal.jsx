import React, { memo } from "react";
import Image from "next/image";

const MemberDetailModal = memo(({ member, onClose }) => {
  if (!member) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-primary to-secondary h-28 md:h-32 relative">
          <button
            className="absolute top-3 right-3 bg-white/20 hover:bg-white/40 rounded-full p-1 transition-colors cursor-pointer"
            onClick={onClose}
            aria-label="Close"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <div className="absolute -bottom-14 left-1/2 transform -translate-x-1/2 w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-lg">
            <Image
              src={member.photo || "/images/default-avatar.png"}
              alt={member.name}
              fill
              sizes="112px"
              style={{ objectFit: "cover" }}
              loading="eager"
            />
          </div>
        </div>

        <div className="pt-16 pb-6 px-6 text-center">
          <h3 className="text-xl font-bold text-primary mb-2">{member.name}</h3>
          <p className="text-secondary font-medium mb-1">{member.position}</p>

          {member.nim && (
            <div className="mb-4">
              <p className="text-gray-500 text-sm">{member.nim}</p>
              <p className="text-gray-500 text-sm">{member.prodi}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
});

MemberDetailModal.displayName = "MemberDetailModal";

export default MemberDetailModal;
