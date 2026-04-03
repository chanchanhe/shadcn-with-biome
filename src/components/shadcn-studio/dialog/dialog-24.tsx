import { useState } from 'react';
import ContactUSFormDemo from '@/components/shadcn-studio/form/form-10.tsx';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const DialogSlideToTopDemo = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        Slide to top
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          // onEscapeKeyDown={(e) => e.preventDefault()}
          onPointerDownOutside={(e: Event) => e.preventDefault()}
        >
          <DialogHeader>
            <div className="flex justify-between">
              <DialogTitle>Edit profile</DialogTitle>
              <DialogCloseButton />
            </div>
            <DialogDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </DialogDescription>
          </DialogHeader>
          <ContactUSFormDemo />
        </DialogContent>
      </Dialog>
    </>
  );
};

export default DialogSlideToTopDemo;
