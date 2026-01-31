import { useEffect, useRef, useState } from "react";

// share open state value and handler without passing props or using global state mapping ** any storage use it out of context **
export function LitModalDemo() {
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

    return (
        <div>
            <lit-button onClick={() => setOpen(true)}>Open Lit modal</lit-button>

            <lit-modal ref={modalRef as any} title="Hello">
                This is a test modal.
            </lit-modal>
        </div>
    );
}
