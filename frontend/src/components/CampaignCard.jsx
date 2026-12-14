import React from 'react';
import { Swords } from 'lucide-react';

const CampaignCard = ({ title, system, isMaster }) => {
  return (
    <div className="bg-[var(--color-primary-card)] p-6 rounded-xl shadow-lg border border-transparent hover:border-[var(--color-accent)] transition-all duration-300 transform hover:scale-105 cursor-pointer group">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-bold text-white font-title truncate">
          {title}
        </h3>
        <Swords className="w-6 h-6 text-[var(--color-accent)] group-hover:animate-pulse" />
      </div>
      <p className="text-[var(--color-light)]/80 mb-1">
        Sistema: <span className="font-semibold text-white">{system}</span>
      </p>
      
      {isMaster && (
        <span className="text-xs font-bold uppercase bg-[var(--color-accent)]/80 text-white px-2 py-1 rounded-full">
          Mestre
        </span>
      )}

    </div>
  );
};

export default CampaignCard;
