import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import Button from './Button.jsx';
import Field from './Field.jsx';
import Modal from './Modal.jsx';

export default function EditProfile({ onClose }) {
  const { user, updateProfile } = useAuth();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get('name');
    setBusy(true);
    try {
      await updateProfile({ name });
      onClose();
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <Modal label="Edit profile" header={<h2 className="text-2xl">Edit profile</h2>} onClose={onClose}>
      <form onSubmit={handleSubmit} className="grid gap-4">
        <Field label="Your name" name="name" defaultValue={user.name} maxLength={60} required autoFocus />
        <p role="alert" className="text-[15px] font-medium text-danger empty:hidden">{error}</p>
        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
          <Button disabled={busy}>Save changes</Button>
        </div>
      </form>
    </Modal>
  );
}