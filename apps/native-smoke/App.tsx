import { useState } from "react";
import type { ReactNode } from "react";
import { Pressable, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, View } from "react-native";
import { NativeThemeProvider, useNativeTheme } from "@visible-ui/native/theme";
import { Button } from "@visible-ui/native/button";
import { IconButton } from "@visible-ui/native/icon-button";
import { Badge } from "@visible-ui/native/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@visible-ui/native/card";
import { Field } from "@visible-ui/native/field";
import { TextField } from "@visible-ui/native/text-field";
import { TextArea } from "@visible-ui/native/text-area";
import { Checkbox } from "@visible-ui/native/checkbox";
import { Switch } from "@visible-ui/native/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@visible-ui/native/tabs";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@visible-ui/native/dialog";
import {
  Sheet,
  SheetBody,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@visible-ui/native/sheet";
import { ToastProvider, useToast } from "@visible-ui/native/toast";
import { BarChart, Chart, ChartPlot, DonutChart, LineChart, LineMark, XAxis, YAxis } from "@visible-ui/charts/native";

const traffic = [
  { month: "Jan", desktop: 120, mobile: 64 },
  { month: "Feb", desktop: 148, mobile: 82 },
  { month: "Mar", desktop: 136, mobile: 104 },
  { month: "Apr", desktop: 176, mobile: 128 },
];
const series = [
  { key: "desktop", label: "Desktop" },
  { key: "mobile", label: "Mobile" },
];
const devices = [
  { device: "Desktop", share: 52 },
  { device: "Mobile", share: 36 },
  { device: "Tablet", share: 12 },
];

function Gallery() {
  const t = useNativeTheme();
  const toast = useToast();
  const [email, setEmail] = useState("not-an-email");
  const [notes, setNotes] = useState("");
  const [digest, setDigest] = useState(true);
  const [autoSave, setAutoSave] = useState(false);
  const [saving, setSaving] = useState(false);
  const emailError = email.includes("@") ? undefined : "Enter a valid email address.";

  return (
    <SafeAreaView style={[styles.safe, { backgroundColor: t.colors.bgCanvas }]}>
      <StatusBar barStyle={t.mode === "dark" ? "light-content" : "dark-content"} />
      <ScrollView contentContainerStyle={[styles.content, { padding: t.spacing[4], gap: t.spacing[5] }]}>
        <View style={{ gap: t.spacing[2] }}>
          <Text style={[styles.eyebrow, { color: t.colors.fgTertiary, fontSize: t.typography.size.xs }]}>
            VISIBLEUI · REACT NATIVE GALLERY
          </Text>
          <Text
            style={{
              color: t.colors.fgPrimary,
              fontFamily: t.font.serif,
              fontSize: t.typography.size["3xl"],
              fontWeight: "500",
            }}
          >
            Native smoke fixture
          </Text>
          <Text style={{ color: t.colors.fgSecondary, fontSize: t.typography.size.base, lineHeight: 22 }}>
            Theme {t.mode} · minimum touch target {t.minTouchTarget} · hairline {t.hairlineWidth}. Not a product
            app: every section below is a component, chart or accessibility check.
          </Text>
        </View>

        <Section title="Actions">
          <View style={styles.row}>
            <Button
              onPress={() => {
                setSaving(true);
                setTimeout(() => {
                  setSaving(false);
                  toast.show({ title: "Draft saved", tone: "success", action: { label: "Undo", onPress: () => {} } });
                }, 400);
              }}
              loading={saving}
            >
              Save changes
            </Button>
            <Button variant="secondary" onPress={() => toast.show("Secondary action pressed")}>
              Preview
            </Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger" disabled>
              Delete
            </Button>
            <IconButton label="Refresh preview" icon={<Text style={{ fontSize: 18 }}>↻</Text>} />
          </View>
          <View style={styles.row}>
            <Badge tone="neutral">Draft</Badge>
            <Badge tone="accent" dot>
              Published
            </Badge>
            <Badge tone="success">Synced</Badge>
            <Badge tone="warning" size="md">
              Review
            </Badge>
            <Badge tone="danger" dot>
              Blocked
            </Badge>
            <Badge tone="info">Beta</Badge>
          </View>
        </Section>

        <Section title="Card · Field · Choice">
          <Card>
            <CardHeader>
              <CardTitle>Project brief</CardTitle>
              <CardDescription>Flat surface, zero radius, hairline border.</CardDescription>
            </CardHeader>
            <CardContent style={{ gap: t.spacing[4] }}>
              <Field label="Email" description="Work address" error={emailError} required>
                <TextField value={email} onChangeText={setEmail} keyboardType="email-address" />
              </Field>
              <TextArea label="Notes" description="Visible to your team" value={notes} onChangeText={setNotes} />
              <Checkbox
                label="Weekly digest"
                description="Sent every Monday"
                checked={digest}
                onCheckedChange={setDigest}
              />
              <Switch
                label="Auto-save"
                description="Write to the local draft immediately."
                checked={autoSave}
                onCheckedChange={setAutoSave}
              />
            </CardContent>
            <CardFooter>
              <Button variant="secondary">Cancel</Button>
              <Button>Apply</Button>
            </CardFooter>
          </Card>
        </Section>

        <Section title="Tabs">
          <Tabs defaultValue="overview">
            <TabsList accessibilityLabel="Gallery sections">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <Text style={{ color: t.colors.fgSecondary }}>Overview panel content.</Text>
            </TabsContent>
            <TabsContent value="activity">
              <Text style={{ color: t.colors.fgSecondary }}>Activity panel content.</Text>
            </TabsContent>
          </Tabs>
        </Section>

        <Section title="Overlays">
          <View style={styles.row}>
            <Dialog>
              <DialogTrigger>Open dialog</DialogTrigger>
              <DialogContent closeLabel="Close dialog">
                <DialogHeader>
                  <DialogTitle>Rename workspace</DialogTitle>
                  <DialogDescription>Changes the URL immediately.</DialogDescription>
                </DialogHeader>
                <DialogBody>
                  <TextField label="Workspace name" defaultValue="Ametrine" />
                </DialogBody>
                <DialogFooter>
                  <DialogClose>Cancel</DialogClose>
                  <Button onPress={() => toast.show({ title: "Workspace renamed", tone: "success" })}>
                    Save
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Sheet>
              <SheetTrigger>Open sheet</SheetTrigger>
              <SheetContent placement="bottom" closeLabel="Close sheet">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <SheetBody>
                  <Text style={{ color: t.colors.fgSecondary }}>Drag the handle down or press Done.</Text>
                </SheetBody>
                <SheetFooter>
                  <SheetClose>Done</SheetClose>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </View>
        </Section>

        <Section title="Charts · Skia v3">
          <Card padding="sm">
            <LineChart data={traffic} xKey="month" series={series} height={220} yFormat={(v) => `${v}k`} />
          </Card>
          <Card padding="sm">
            <BarChart data={traffic} xKey="month" series={series} stacked height={220} />
          </Card>
          <Card padding="sm">
            <DonutChart data={devices} labelKey="device" valueKey="share" height={220} centerLabel="Share" />
          </Card>
          <Card padding="sm">
            <Chart data={traffic} xKey="month" series={series} includeZero height={200}>
              <ChartPlot>
                <XAxis />
                <YAxis />
                <LineMark seriesKey="desktop" />
                <LineMark seriesKey="mobile" />
              </ChartPlot>
            </Chart>
          </Card>
        </Section>

        <Pressable
          accessibilityRole="button"
          onPress={() =>
            toast.show({
              title: "Sheet exported",
              description: "The CSV is ready in your downloads.",
              tone: "success",
              action: { label: "Share", onPress: () => {} },
            })
          }
          style={{
            minHeight: t.minTouchTarget,
            alignItems: "center",
            justifyContent: "center",
            borderWidth: t.hairlineWidth,
            borderColor: t.colors.borderDefault,
          }}
        >
          <Text style={{ color: t.colors.fgPrimary }}>Trigger a toast</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  const t = useNativeTheme();
  return (
    <View style={{ gap: t.spacing[3] }}>
      <Text
        style={{
          color: t.colors.fgSecondary,
          fontFamily: t.font.mono,
          fontSize: t.typography.size.xs,
          letterSpacing: 0.6,
          textTransform: "uppercase",
        }}
      >
        {title}
      </Text>
      {children}
    </View>
  );
}

export default function App() {
  return (
    <NativeThemeProvider mode="system">
      <ToastProvider position="bottom" insets={{ bottom: 12 }}>
        <Gallery />
      </ToastProvider>
    </NativeThemeProvider>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1 },
  content: { paddingBottom: 48 },
  row: { flexDirection: "row", flexWrap: "wrap", gap: 8, alignItems: "center" },
  eyebrow: { fontFamily: "monospace", letterSpacing: 0.8 },
});
