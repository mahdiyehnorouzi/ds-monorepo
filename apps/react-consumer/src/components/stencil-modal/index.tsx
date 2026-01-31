import { useEffect, useRef, useState } from "react";

export function StencilModalDemo() {
  const [open, setOpen] = useState(false);
  const modalRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = modalRef.current;
    if (!el) return;

    const onClose = () => setOpen(false);
    el.addEventListener("ds-close", onClose);
    return () => el.removeEventListener("ds-close", onClose);
  }, []);

  useEffect(() => {
    const el = modalRef.current as any;
    if (el) el.open = open;
  }, [open]);

  // className should be accpeted and got applied on defined components
  // all aviable props should recommend in component usage based on ts structure 
  return (
    <div>
      <stc-button onClick={() => setOpen(true)}>Open stencil modal</stc-button>

      <stc-modal ref={modalRef as any} title="Hello">
        This is a test modal.
      </stc-modal>
    </div>
  );
}
