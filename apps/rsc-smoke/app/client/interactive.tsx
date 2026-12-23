"use client";

import { useState } from "react";
import { Button } from "@visible-ui/react/button";
import { Dialog, DialogBody, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@visible-ui/react/dialog";

export function InteractiveDemo() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <Dialog>
        <DialogTrigger>
          <Button variant="secondary">Open dialog</Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>RSC smoke dialog</DialogTitle>
          </DialogHeader>
          <DialogBody>Rendered from a client boundary.</DialogBody>
          <DialogFooter>
            <Button variant="primary" onClick={() => setCount((value) => value + 1)}>
              Clicked {count}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
