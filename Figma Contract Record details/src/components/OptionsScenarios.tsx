import { useState } from 'react';
import { OptionItem } from '../types/business-case';
import { OptionsGridEnhanced } from './OptionsGridEnhanced';
import { OptionDetailPage } from './OptionDetailPage';
import { PreferredOptionSummary } from './PreferredOptionSummary';

interface OptionsScenariosProps {
  options: OptionItem[];
  onChange: (options: OptionItem[]) => void;
}

export function OptionsScenarios({ options, onChange }: OptionsScenariosProps) {
  const [selectedOption, setSelectedOption] = useState<OptionItem | null>(null);
  const [showDetailPage, setShowDetailPage] = useState(false);

  const handleViewDetails = (option: OptionItem) => {
    setSelectedOption(option);
    setShowDetailPage(true);
  };

  const handleSaveOption = (updatedOption: OptionItem) => {
    const updatedOptions = options.map(opt =>
      opt.id === updatedOption.id ? updatedOption : opt
    );
    onChange(updatedOptions);
  };

  const handleCloseDetail = () => {
    setShowDetailPage(false);
    setSelectedOption(null);
  };

  // If detail page is shown, render it full screen
  if (showDetailPage && selectedOption) {
    return (
      <OptionDetailPage
        option={selectedOption}
        onClose={handleCloseDetail}
        onSave={handleSaveOption}
      />
    );
  }

  // Otherwise show the list view with preferred option summary
  return (
    <div className="h-full flex flex-col">
      {/* Preferred Option Summary Section */}
      <div className="flex-shrink-0">
        <PreferredOptionSummary options={options} onViewDetails={handleViewDetails} />
      </div>

      {/* Options List */}
      <div className="flex-1 overflow-hidden">
        <OptionsGridEnhanced
          options={options}
          onChange={onChange}
          onViewDetails={handleViewDetails}
        />
      </div>
    </div>
  );
}
