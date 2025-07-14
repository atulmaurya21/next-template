import React from 'react';
import { Dialog } from '@qcVkyc/components/ui/Dialog';
import ChangePassword from '../layout/ChangePassword';

interface ChangePasswordModalProps {
  open: boolean;
  onClose: () => void;
}

const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({ open, onClose }) => {
  return (
    <Dialog open={open} onClose={onClose}>
      <ChangePassword onClose={onClose} />
    </Dialog>
  );
};

export default ChangePasswordModal;
