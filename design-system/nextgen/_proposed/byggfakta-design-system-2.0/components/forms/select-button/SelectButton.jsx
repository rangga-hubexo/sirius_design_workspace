import * as React from 'react';
import { Button } from '../../core/button/Button.jsx';

function SelectButton({ isSelected, size = 'default', icon, onSelect, onUnselect, onClick, children, ...props }) {
  return (
    <Button
      variant="select"
      size={size}
      isSelected={isSelected}
      icon={icon}
      onClick={(e) => {
        onClick && onClick(e);
        isSelected ? onUnselect && onUnselect() : onSelect && onSelect();
      }}
      {...props}
    >
      {children}
    </Button>
  );
}

export { SelectButton };
