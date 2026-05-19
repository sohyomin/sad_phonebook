'use client';

import { useState, useEffect, useCallback } from 'react';
import { getSupabase } from '@/lib/supabase';
import { Contact } from '@/types/contact';
import ContactTable from '@/components/ContactTable';
import ContactForm from '@/components/ContactForm';
import DeleteConfirmDialog from '@/components/DeleteConfirmDialog';

export default function Home() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingContact, setEditingContact] = useState<Contact | null>(null);
  const [deletingContact, setDeletingContact] = useState<Contact | null>(null);

  const fetchContacts = useCallback(async () => {
    const { data, error } = await getSupabase()
      .from('contacts')
      .select('*')
      .order('name', { ascending: true });
    if (!error && data) setContacts(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchContacts();
  }, [fetchContacts]);

  const handleSave = async (formData: { name: string; phone: string; memo: string }) => {
    if (editingContact) {
      const { error } = await getSupabase()
        .from('contacts')
        .update(formData)
        .eq('id', editingContact.id);
      if (error) throw error;
      setContacts((prev) =>
        prev
          .map((c) => (c.id === editingContact.id ? { ...c, ...formData } : c))
          .sort((a, b) => a.name.localeCompare(b.name, 'ko'))
      );
    } else {
      const { data, error } = await getSupabase()
        .from('contacts')
        .insert(formData)
        .select()
        .single();
      if (error) throw error;
      setContacts((prev) =>
        [...prev, data].sort((a, b) => a.name.localeCompare(b.name, 'ko'))
      );
    }
    setShowForm(false);
    setEditingContact(null);
  };

  const handleDelete = async () => {
    if (!deletingContact) return;
    const { error } = await getSupabase()
      .from('contacts')
      .delete()
      .eq('id', deletingContact.id);
    if (error) throw error;
    setContacts((prev) => prev.filter((c) => c.id !== deletingContact.id));
    setDeletingContact(null);
  };

  const openAdd = () => {
    setEditingContact(null);
    setShowForm(true);
  };

  const openEdit = (contact: Contact) => {
    setEditingContact(contact);
    setShowForm(true);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">전화번호부</h1>
          <button
            onClick={openAdd}
            className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
          >
            + 추가
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-sm border">
          {loading ? (
            <div className="text-center py-16 text-gray-500 text-sm">불러오는 중…</div>
          ) : (
            <ContactTable
              contacts={contacts}
              onEdit={openEdit}
              onDelete={setDeletingContact}
            />
          )}
        </div>
      </div>

      {showForm && (
        <ContactForm
          contact={editingContact}
          onSave={handleSave}
          onClose={() => {
            setShowForm(false);
            setEditingContact(null);
          }}
        />
      )}

      {deletingContact && (
        <DeleteConfirmDialog
          contact={deletingContact}
          onConfirm={handleDelete}
          onClose={() => setDeletingContact(null)}
        />
      )}
    </main>
  );
}
