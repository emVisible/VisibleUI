import { Badge, Card, CardContent, CardDescription, CardHeader, CardTitle } from "@visible-ui/react";
import { Button } from "@visible-ui/react/button";
import {
  Field,
  FieldControl,
  FieldDescription,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
} from "@visible-ui/react/field";
import { NumberField } from "@visible-ui/react/number-field";
import { VisibleUIProvider } from "@visible-ui/react/provider";
import { ScrollArea } from "@visible-ui/react/scroll-area";
import { ToastProvider } from "@visible-ui/react/toast";
import { FieldForm } from "./client/field-form";
import { InteractiveDemo } from "./client/interactive";

export default function Page() {
  return (
    <main style={{ maxWidth: 640, margin: "48px auto", padding: "0 24px" }}>
      <VisibleUIProvider
        messages={{
          alertDismiss: "关闭",
          dialogClose: "关闭对话框",
          linkExternalHint: "（在新标签页打开）",
          numberFieldDecrement: "减少",
          numberFieldIncrement: "增加",
          comboboxClear: "清除",
          comboboxToggle: "展开选项",
          comboboxRemove: "移除",
          toastDismiss: "关闭通知",
          toastRegion: "通知",
        }}
      >
        <ToastProvider>
          <Card>
            <CardHeader>
              <CardTitle>VisibleUI RSC smoke</CardTitle>
              <CardDescription>
                Server Component imports root and subpaths; a client boundary renders the
                interactive Field form and dialog.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
                <Badge tone="accent">RSC</Badge>
                <Button variant="primary">Server-rendered button</Button>
                <InteractiveDemo />
              </div>

              <Fieldset disabled style={{ marginTop: 24 }}>
                <FieldsetLegend>Server-rendered fieldset</FieldsetLegend>
                <Field name="workspace">
                  <FieldLabel required>Workspace</FieldLabel>
                  <FieldControl defaultValue="Ametrine" />
                  <FieldDescription>Rendered directly from a Server Component.</FieldDescription>
                </Field>
                <NumberField
                  label="Seats"
                  defaultValue={4}
                  min={1}
                  max={20}
                  decrementLabel="Remove seat"
                  incrementLabel="Add seat"
                />
              </Fieldset>

              <div style={{ marginTop: 24 }}>
                <ScrollArea style={{ maxHeight: 320, border: "1px solid #dcd9d2", padding: 16 }}>
                  <FieldForm />
                </ScrollArea>
              </div>
            </CardContent>
          </Card>
        </ToastProvider>
      </VisibleUIProvider>
    </main>
  );
}
