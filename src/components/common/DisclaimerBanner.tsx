import React, { useState } from 'react';
import { Info, X } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { getUI } from '../../utils/i18n';

interface Props {
  featureName?: string;
  backendNeeded?: string;
}

export const DisclaimerBanner: React.FC<Props> = ({
  featureName = 'Feature',
  backendNeeded = 'live APIs'
}) => {
  const [dismissed, setDismissed] = useState(false);
  const { userLanguage } = useApp();
  const ui = getUI(userLanguage);

  if (dismissed) return null;

  return (
    <div className="bg-sand-200/80 border border-sand-300 rounded-xl p-3 sm:p-3.5 mb-6 text-xs sm:text-sm text-charcoal-700 flex items-start justify-between gap-3 shadow-sm">
      <div className="flex items-start gap-2.5">
        <Info className="w-4 h-4 text-forest-700 mt-0.5 shrink-0" />
        <div>
          <span className="font-semibold text-forest-900">{ui.common.demoNoteTitle} </span>
          <span>
            {featureName} {ui.common.demoNoteBodyStart} {backendNeeded}. {ui.common.demoNoteBodyEnd}
          </span>
        </div>
      </div>
      <button
        onClick={() => setDismissed(true)}
        className="text-charcoal-400 hover:text-charcoal-700 p-0.5 rounded transition"
        title={ui.common.dismiss}
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
