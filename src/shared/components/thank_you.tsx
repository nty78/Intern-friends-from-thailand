'use client';

import CheckIcon from '@mui/icons-material/Check';
import CancelIcon from '@mui/icons-material/Cancel';

type ActionType = {
  submit: boolean;
  cancel: boolean;
};

type DialogCardProps = {
  success?: boolean;
  title: string;
  subtitle: string;
  action: ActionType;
  onSubmit?: () => void;
  onCancel?: () => void;
};

const DialogCard: React.FC<DialogCardProps> = ({
  success = false,
  title,
  subtitle,
  action,
  onSubmit,
  onCancel,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-md mx-auto text-center">
      <div className="flex justify-center mb-4">
        {success ? (
          <CheckIcon className="text-blue-600" style={{ fontSize: 48 }} />
        ) : (
          <CancelIcon className="text-red-600" style={{ fontSize: 48 }} />
        )}
      </div>
      <h2 className="text-blue-600 font-semibold text-lg mb-2">{title}</h2>
      <p className="text-sm text-gray-800 mb-6">{subtitle}</p>

      <div className="flex justify-center gap-4">
        {action.submit && (
          <button
            onClick={onSubmit}
            className="px-4 py-2 text-sm rounded border border-blue-600 text-blue-600 hover:bg-blue-50 transition"
          >
            Confirm
          </button>
        )}
        {action.cancel && (
          <button
            onClick={onCancel}
            className="px-4 py-2 text-sm rounded border border-gray-300 hover:bg-gray-100 transition"
          >
            Close
          </button>
        )}
      </div>
    </div>
  );
};

export default DialogCard;
