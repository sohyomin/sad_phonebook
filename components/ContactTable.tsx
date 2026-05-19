'use client';

import { Contact } from '@/types/contact';

interface Props {
  contacts: Contact[];
  onEdit: (contact: Contact) => void;
  onDelete: (contact: Contact) => void;
}

export default function ContactTable({ contacts, onEdit, onDelete }: Props) {
  if (contacts.length === 0) {
    return (
      <div className="text-center py-16 text-gray-500 text-sm">
        저장된 연락처가 없습니다. 추가 버튼을 눌러 첫 연락처를 등록하세요.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b">
            <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">이름</th>
            <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">전화번호</th>
            <th className="text-left px-4 py-3 text-sm font-semibold text-gray-600">메모</th>
            <th className="px-4 py-3" />
          </tr>
        </thead>
        <tbody>
          {contacts.map((contact) => (
            <tr key={contact.id} className="border-b last:border-0 hover:bg-gray-50">
              <td className="px-4 py-3 text-sm font-medium">{contact.name}</td>
              <td className="px-4 py-3 text-sm">{contact.phone}</td>
              <td className="px-4 py-3 text-sm text-gray-500">{contact.memo ?? '—'}</td>
              <td className="px-4 py-3 text-right whitespace-nowrap space-x-2">
                <button
                  onClick={() => onEdit(contact)}
                  className="text-sm px-3 py-1 rounded border border-gray-300 hover:bg-gray-100 transition-colors"
                >
                  수정
                </button>
                <button
                  onClick={() => onDelete(contact)}
                  className="text-sm px-3 py-1 rounded border border-red-300 text-red-600 hover:bg-red-50 transition-colors"
                >
                  삭제
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
