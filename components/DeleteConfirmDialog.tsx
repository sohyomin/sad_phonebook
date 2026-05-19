'use client';

import { useState } from 'react';
import { Contact } from '@/types/contact';

interface Props {
  contact: Contact;
  onConfirm: () => Promise<void>;
  onClose: () => void;
}

export default function DeleteConfirmDialog({ contact, onConfirm, onClose }: Props) {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm();
    } catch {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-sm">
        <div className="px-6 py-4">
          <h2 className="text-lg font-semibold mb-2">연락처 삭제</h2>
          <p className="text-sm text-gray-600">
            <span className="font-medium">{contact.name}</span> ({contact.phone})을(를) 삭제하시겠습니까?
            <br />
            이 작업은 되돌릴 수 없습니다.
          </p>
        </div>
        <div className="px-6 pb-4 flex justify-end space-x-2">
          <button
            onClick={onClose}
            disabled={loading}
            className="px-4 py-2 text-sm rounded border border-gray-300 hover:bg-gray-100 disabled:opacity-50 transition-colors"
          >
            취소
          </button>
          <button
            onClick={handleConfirm}
            disabled={loading}
            className="px-4 py-2 text-sm rounded bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 transition-colors"
          >
            {loading ? '삭제 중…' : '삭제'}
          </button>
        </div>
      </div>
    </div>
  );
}
