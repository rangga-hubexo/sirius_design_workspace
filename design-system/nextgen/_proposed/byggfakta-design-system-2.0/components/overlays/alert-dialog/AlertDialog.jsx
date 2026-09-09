import * as React from 'react';
import { Dialog } from '../dialog/Dialog.jsx';
import { Button } from '../../core/button/Button.jsx';

function AlertDialog({ open, defaultOpen, onOpenChange, children }) {
  return <Dialog open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>{children}</Dialog>;
}

function AlertDialogTrigger(props) { return <Dialog.Trigger {...props} />; }

function AlertDialogContent({ children, ...props }) {
  return <Dialog.Content showCloseButton={false} {...props}>{children}</Dialog.Content>;
}

/* Both footer buttons dismiss: the action runs its handler and closes, cancel
   just closes. Rendered through Dialog.Close asChild so there is exactly one
   real <button> per action. */
function AlertDialogAction({ variant = 'default', children, onClick, ...props }) {
  return (
    <Dialog.Close asChild>
      <Button variant={variant} onClick={onClick} {...props}>{children}</Button>
    </Dialog.Close>
  );
}

function AlertDialogCancel({ children = 'Cancel', ...props }) {
  return <Dialog.Close asChild><Button variant="secondary" {...props}>{children}</Button></Dialog.Close>;
}

AlertDialog.Trigger = AlertDialogTrigger;
AlertDialog.Content = AlertDialogContent;
AlertDialog.Header = Dialog.Header;
AlertDialog.Footer = Dialog.Footer;
AlertDialog.Title = Dialog.Title;
AlertDialog.Description = Dialog.Description;
AlertDialog.Action = AlertDialogAction;
AlertDialog.Cancel = AlertDialogCancel;

export { AlertDialog };
