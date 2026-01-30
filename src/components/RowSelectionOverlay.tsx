import { OverlayPanel } from "primereact/overlaypanel";
import { Button } from "primereact/button";
import { InputNumber } from "primereact/inputnumber";
import { useState, type MutableRefObject } from "react";

type Props = {
  overlayRef: MutableRefObject<OverlayPanel | null>;
  onApply: (count: number) => void;
};

const RowSelectionOverlay = ({ overlayRef, onApply }: Props) => {
  const [count, setCount] = useState<number | null>(null);

  return (
    <OverlayPanel ref={overlayRef}>
      <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
        <InputNumber
          value={count}
          onValueChange={(e) => setCount(e.value ?? null)}
          placeholder="Enter number"
          min={1}
        />
        <Button
          label="Apply"
          onClick={() => {
            if (count && count > 0) {
              onApply(count);
              overlayRef.current?.hide();
              setCount(null);
            }
          }}
        />
      </div>
    </OverlayPanel>
  );
};

export default RowSelectionOverlay;
