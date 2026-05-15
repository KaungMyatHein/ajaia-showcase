"use client";

import { useEffect, useState } from "react";
import {
  IconAlertTriangle,
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconCircleFilled,
  IconDeviceTablet,
  IconHeadphones,
  IconLanguage,
  IconLock,
  IconMicrophone,
  IconPlayerPause,
  IconPlayerPlay,
  IconPlayerStop,
  IconSearch,
  IconSettings,
  IconShieldCheck,
  IconSignature,
  IconSparkles,
  IconUserCheck,
  IconVolume,
  IconX,
} from "@tabler/icons-react";
import { todayEncounters, sessions, getSessionById } from "@/lib/mock-data";
import type { Encounter, Session, TranscriptLine } from "@/lib/types";
import { IPhoneFrame } from "@/components/iphone-frame";
import { IPadFrame } from "@/components/ipad-frame";
import {
  IOS,
  IOSButton,
  IOSCallout,
  IOSCell,
  IOSChip,
  IOSLargeTitle,
  IOSNavBar,
  IOSSection,
  IOSSegmented,
  IOSSheet,
  IOSStatusDot,
  IOSToggle,
} from "@/components/ios-ui";

type Phase = "home" | "setup" | "consent" | "live" | "end";
type EncounterType = "triage" | "bedside" | "discharge";

/* All encounters fall back to Jorge's session data for the live demo */
const DEMO_SESSION_ID = "sess-001";

export default function MobileTranslatorApp() {
  const [phase, setPhase] = useState<Phase>("home");
  const [activeEnc, setActiveEnc] = useState<Encounter | null>(null);

  /* settings */
  const [retain, setRetain] = useState(true);
  const [strictClarity, setStrictClarity] = useState(true);
  const [crossDevice, setCrossDevice] = useState(true);
  const [encType, setEncType] = useState<EncounterType>("bedside");

  /* live state */
  const [paused, setPaused] = useState(false);
  const [listening, setListening] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [chosenMeaning, setChosenMeaning] = useState(
    "Leave the hospital (dar de alta)",
  );

  /* sheets */
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [clarityOpen, setClarityOpen] = useState(false);
  const [humanOpen, setHumanOpen] = useState(false);
  const [endSheetOpen, setEndSheetOpen] = useState(false);
  const [mirrorLine, setMirrorLine] = useState<TranscriptLine | null>(null);

  useEffect(() => {
    if (phase !== "live" || paused) return;
    const t = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(t);
  }, [phase, paused]);

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const ss = s % 60;
    return `${String(m).padStart(2, "0")}:${String(ss).padStart(2, "0")}`;
  };

  const startSession = (enc: Encounter) => {
    setActiveEnc(enc);
    /* map encounter type to setup default */
    if (enc.encounterType === "Triage") setEncType("triage");
    else if (enc.encounterType === "Discharge") setEncType("discharge");
    else setEncType("bedside");
    setPhase("setup");
  };

  const goHome = () => {
    setPhase("home");
    setActiveEnc(null);
    setElapsed(0);
    setPaused(false);
    setListening(true);
    setClarityOpen(false);
    setHumanOpen(false);
    setMirrorLine(null);
  };

  /* The demo session always uses sess-001's rich transcript */
  const demoSession = getSessionById(DEMO_SESSION_ID)!;
  const patientName = activeEnc?.patient.name ?? demoSession.patient.name;
  const patientLang = activeEnc?.patient.language ?? demoSession.patient.language;
  const room = activeEnc?.room ?? "Rm 14";

  /* Latest clinician message used by the iPad patient display */
  const lastClinicianMessage = [...demoSession.transcript]
    .reverse()
    .find((m) => m.speaker === "clinician");

  return (
    <div
      style={{
        minHeight: "calc(100vh - 64px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 32,
        flexWrap: "wrap",
        padding: "24px 16px",
      }}
    >
      {crossDevice && (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
          <DeviceOwnerLabel
            role="Patient"
            name={patientName}
            language={patientLang}
            tint={IOS.indigo}
          />
          <IPadFrame>
            <IPadPatientView
              phase={phase}
              patient={patientName}
              language={patientLang}
              elapsed={fmt(elapsed)}
              latestClinician={lastClinicianMessage}
              onConsentYes={() => setPhase("live")}
              onMic={() => {}}
            />
          </IPadFrame>
          <div style={{ fontSize: 11, color: "rgba(0,0,0,0.5)" }}>
            iPad Pro 11&quot; · bedside stand · {patientLang}
          </div>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <DeviceOwnerLabel
          role="Clinician"
          name="Maya Rodriguez, RN"
          language="English"
          tint={IOS.blue}
        />
        <IPhoneFrame>
        <div
          style={{
            position: "relative",
            height: "100%",
            background: IOS.systemBg,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {phase === "home" && <HomeView onTap={startSession} />}

          {phase === "setup" && activeEnc && (
            <SetupView
              encounter={activeEnc}
              retain={retain}
              setRetain={setRetain}
              strictClarity={strictClarity}
              setStrictClarity={setStrictClarity}
              crossDevice={crossDevice}
              setCrossDevice={setCrossDevice}
              encType={encType}
              setEncType={setEncType}
              onContinue={() => setPhase("consent")}
              onBack={goHome}
            />
          )}

          {phase === "consent" && (
            <ConsentView
              patient={patientName}
              language={patientLang}
              crossDevice={crossDevice}
              onAccept={() => setPhase("live")}
              onHuman={() => {
                setPhase("live");
                setHumanOpen(true);
              }}
              onBack={() => setPhase("setup")}
            />
          )}

          {phase === "live" && (
            <LiveView
              patient={patientName}
              language={patientLang}
              room={room}
              messages={demoSession.transcript}
              elapsed={fmt(elapsed)}
              listening={listening && !paused}
              paused={paused}
              crossDevice={crossDevice}
              chosenMeaning={chosenMeaning}
              onMirror={setMirrorLine}
              onClarity={() => setClarityOpen(true)}
              onHuman={() => setHumanOpen(true)}
              onPause={() => setPaused((p) => !p)}
              onEnd={() => setEndSheetOpen(true)}
              onSettings={() => setSettingsOpen(true)}
              onMicTap={() => setListening((l) => !l)}
            />
          )}

          {phase === "end" && (
            <EndView
              patient={patientName}
              language={patientLang}
              duration={fmt(elapsed)}
              hash={demoSession.hash}
              onHome={goHome}
            />
          )}

          {/* SHEETS */}
          <SettingsSheet
            open={settingsOpen}
            onClose={() => setSettingsOpen(false)}
            retain={retain}
            setRetain={setRetain}
            strictClarity={strictClarity}
            setStrictClarity={setStrictClarity}
            crossDevice={crossDevice}
            setCrossDevice={setCrossDevice}
            encType={encType}
            setEncType={setEncType}
          />

          <IOSSheet
            open={clarityOpen}
            onClose={() => setClarityOpen(false)}
            title="Clarity Filter"
          >
            <ClarityContent
              chosen={chosenMeaning}
              onChoose={setChosenMeaning}
              onClose={() => setClarityOpen(false)}
            />
          </IOSSheet>

          <IOSSheet
            open={humanOpen}
            onClose={() => setHumanOpen(false)}
            title="Human interpreter"
          >
            <HumanContent onClose={() => setHumanOpen(false)} />
          </IOSSheet>

          <IOSSheet
            open={endSheetOpen}
            onClose={() => setEndSheetOpen(false)}
            title="End session"
          >
            <EndConfirmContent
              onSave={() => {
                setEndSheetOpen(false);
                setPhase("end");
              }}
              onDiscard={() => {
                setEndSheetOpen(false);
                setPhase("end");
              }}
              onCancel={() => setEndSheetOpen(false)}
            />
          </IOSSheet>

          {mirrorLine && (
            <MirrorOverlay
              line={mirrorLine}
              language={patientLang}
              onClose={() => setMirrorLine(null)}
            />
          )}
        </div>
      </IPhoneFrame>
        <div style={{ fontSize: 11, color: "rgba(0,0,0,0.5)" }}>
          iPhone 16 Pro · clinician&apos;s pocket · English
        </div>
      </div>
    </div>
  );
}

function DeviceOwnerLabel({
  role,
  name,
  language,
  tint,
}: {
  role: string;
  name: string;
  language: string;
  tint: string;
}) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 14px",
        borderRadius: 14,
        background: "white",
        boxShadow: `0 0 0 0.5px ${IOS.opaqueSeparator}, 0 4px 14px -4px rgba(0,0,0,0.08)`,
      }}
    >
      <div
        style={{
          width: 28,
          height: 28,
          borderRadius: 999,
          background: tint,
          color: "white",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 11,
          fontWeight: 700,
        }}
      >
        {name
          .split(" ")
          .filter((_, i) => i < 2)
          .map((w) => w[0])
          .join("")}
      </div>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
        <span
          style={{
            fontSize: 9,
            fontWeight: 700,
            color: tint,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
          }}
        >
          {role} · {language}
        </span>
        <span style={{ fontSize: 12, fontWeight: 600, color: IOS.label }}>
          {name}
        </span>
      </div>
    </div>
  );
}

/* ===========================================================
   HOME — patient list (entry point)
   =========================================================== */
function HomeView({ onTap }: { onTap: (e: Encounter) => void }) {
  const active = todayEncounters.find((e) => e.status === "active");
  const waiting = todayEncounters.filter((e) => e.status === "waiting");
  const recent = sessions
    .filter((s) => s.id !== DEMO_SESSION_ID)
    .slice(0, 3);

  return (
    <div
      style={{
        background: IOS.groupedBg,
        height: "100%",
        overflowY: "auto",
        paddingBottom: 24,
      }}
    >
      <IOSNavBar
        title="Today"
        leading={
          <button
            style={{
              border: "none",
              background: "transparent",
              color: IOS.blue,
              cursor: "pointer",
              padding: 0,
            }}
          >
            <IconSearch size={18} />
          </button>
        }
        trailing={
          <div
            style={{
              width: 30,
              height: 30,
              borderRadius: 999,
              background: `linear-gradient(135deg, ${IOS.blue}, ${IOS.indigo})`,
              color: "white",
              fontSize: 11,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            MR
          </div>
        }
      />

      <div style={{ padding: "0 16px 8px" }}>
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: IOS.label,
            letterSpacing: "-0.022em",
            lineHeight: 1.1,
          }}
        >
          Good afternoon
        </div>
        <div style={{ fontSize: 13, color: IOS.secondaryLabel, marginTop: 4 }}>
          {todayEncounters.length} patients need language support
        </div>
      </div>

      {/* Active session card */}
      {active && (
        <div style={{ padding: "12px 16px" }}>
          <div
            onClick={() => onTap(active)}
            style={{
              borderRadius: 16,
              padding: 14,
              background: `linear-gradient(135deg, ${IOS.blue}, ${IOS.indigo})`,
              color: "white",
              cursor: "pointer",
              boxShadow: "0 10px 24px -10px rgba(0,122,255,0.55)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 11,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  opacity: 0.85,
                }}
              >
                <IconCircleFilled size={8} color={IOS.green} />
                Active session
              </div>
              <IconChevronRight size={14} opacity={0.7} />
            </div>
            <div style={{ fontSize: 20, fontWeight: 700, marginTop: 6, letterSpacing: "-0.015em" }}>
              {active.patient.name}
            </div>
            <div style={{ fontSize: 13, marginTop: 2, opacity: 0.9 }}>
              {active.room} · {active.patient.language} · {active.encounterType}
            </div>
            <div
              style={{
                marginTop: 10,
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: "rgba(255,255,255,0.18)",
                padding: "4px 10px",
                borderRadius: 999,
                fontSize: 12,
                fontWeight: 500,
              }}
            >
              <IconLock size={11} />
              Resume — encrypted
            </div>
          </div>
        </div>
      )}

      <IOSSection
        header={`Waiting for translator (${waiting.length})`}
        footer="Auto-flagged from each patient's chart language preference."
      >
        {waiting.map((e, i) => (
          <PatientRow
            key={e.id}
            encounter={e}
            onTap={() => onTap(e)}
            noBorder={i === waiting.length - 1}
          />
        ))}
      </IOSSection>

      <IOSSection header="Recent today" footer="Tap to view audit trail and transcript.">
        {recent.map((s, i) => (
          <SessionRow key={s.id} session={s} noBorder={i === recent.length - 1} />
        ))}
      </IOSSection>
    </div>
  );
}

function PatientRow({
  encounter,
  onTap,
  noBorder,
}: {
  encounter: Encounter;
  onTap: () => void;
  noBorder?: boolean;
}) {
  return (
    <IOSCell
      onClick={onTap}
      leading={
        <div
          style={{
            minWidth: 44,
            padding: "4px 6px",
            background: IOS.fillTertiary,
            borderRadius: 8,
            textAlign: "center",
          }}
        >
          <div style={{ fontSize: 9, color: IOS.secondaryLabel, fontWeight: 600 }}>
            ROOM
          </div>
          <div style={{ fontSize: 13, fontWeight: 700 }}>
            {encounter.room.replace("Rm ", "")}
          </div>
        </div>
      }
      title={encounter.patient.name}
      subtitle={`${encounter.patient.language} · ${encounter.encounterType} · arrived ${encounter.arrivedAt}`}
      chevron
      noBorder={noBorder}
    />
  );
}

function SessionRow({
  session,
  noBorder,
}: {
  session: Session;
  noBorder?: boolean;
}) {
  const saved = session.outcome === "saved";
  const human = session.humanInterpreterMin > 0;
  return (
    <IOSCell
      title={session.patient.name}
      subtitle={
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, flexWrap: "wrap" }}>
          <span>{session.patient.language}</span>
          <span>·</span>
          <span>{Math.floor(session.durationSec / 60)}m {session.durationSec % 60}s</span>
          {session.clarityFlags > 0 && (
            <>
              <span>·</span>
              <span style={{ color: IOS.orange, fontWeight: 600 }}>
                {session.clarityFlags} flag{session.clarityFlags > 1 ? "s" : ""}
              </span>
            </>
          )}
        </span>
      }
      value={
        human ? (
          <span style={{ color: IOS.purple, fontSize: 13, display: "inline-flex", gap: 3, alignItems: "center" }}>
            <IconHeadphones size={11} />
            Human
          </span>
        ) : saved ? (
          <IconCheck size={14} color={IOS.green} stroke={3} />
        ) : null
      }
      chevron
      noBorder={noBorder}
    />
  );
}

/* ===========================================================
   SETUP — pre-flight
   =========================================================== */
function SetupView({
  encounter,
  retain,
  setRetain,
  strictClarity,
  setStrictClarity,
  crossDevice,
  setCrossDevice,
  encType,
  setEncType,
  onContinue,
  onBack,
}: {
  encounter: Encounter;
  retain: boolean;
  setRetain: (v: boolean) => void;
  strictClarity: boolean;
  setStrictClarity: (v: boolean) => void;
  crossDevice: boolean;
  setCrossDevice: (v: boolean) => void;
  encType: EncounterType;
  setEncType: (v: EncounterType) => void;
  onContinue: () => void;
  onBack: () => void;
}) {
  return (
    <div style={{ background: IOS.groupedBg, height: "100%", overflowY: "auto", paddingBottom: 24 }}>
      <IOSNavBar
        title="Pre-flight"
        leading={
          <button
            onClick={onBack}
            style={{
              border: "none",
              background: "transparent",
              display: "inline-flex",
              alignItems: "center",
              color: IOS.blue,
              fontSize: 17,
              cursor: "pointer",
              padding: 0,
              gap: 2,
            }}
          >
            <IconChevronLeft size={20} stroke={2.5} />
            Today
          </button>
        }
      />
      <IOSLargeTitle>{encounter.patient.name}</IOSLargeTitle>
      <div style={{ padding: "0 16px 14px", fontSize: 13, color: IOS.secondaryLabel }}>
        MRN {encounter.patient.mrn} · {encounter.room} · {encounter.encounterType}
      </div>

      <IOSSection header="Language pair" footer="Auto-detected from chart.">
        <IOSCell
          title={`English ⇄ ${encounter.patient.language}`}
          leading={<IconLanguage size={18} color={IOS.blue} />}
          chevron
        />
      </IOSSection>

      <IOSSection header="Encounter type" footer="Loads matching verified medical phrases.">
        <div style={{ padding: "10px 12px" }}>
          <IOSSegmented<EncounterType>
            value={encType}
            onChange={setEncType}
            options={[
              { value: "triage", label: "Triage" },
              { value: "bedside", label: "Bedside" },
              { value: "discharge", label: "Discharge" },
            ]}
          />
        </div>
      </IOSSection>

      <IOSSection header="Security" footer="AES-256 in transit and at rest. Anthropic BAA on file.">
        <IOSCell
          title="Encryption"
          value={
            <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <IOSStatusDot color={IOS.green} size={6} />
              <span style={{ color: IOS.green, fontWeight: 600 }}>AES-256</span>
            </span>
          }
          leading={<IconLock size={18} color={IOS.green} />}
        />
        <IOSCell
          title="Save transcript to chart"
          subtitle="Otherwise deleted at session end"
          trailing={<IOSToggle checked={retain} onChange={setRetain} />}
          noBorder
        />
      </IOSSection>

      <IOSSection header="Cross-device" footer="Mirror to a paired iPad in the room.">
        <IOSCell
          title={`Mirror to iPad in ${encounter.room}`}
          subtitle={crossDevice ? "Paired · iPad Pro 11" : "Not paired"}
          leading={<IconDeviceTablet size={18} color={IOS.blue} />}
          trailing={
            <IOSToggle
              checked={crossDevice}
              onChange={setCrossDevice}
              tint={IOS.blue}
            />
          }
          noBorder
        />
      </IOSSection>

      <IOSSection header="Clinical Clarity" footer="Pauses translation when a medical term is ambiguous.">
        <IOSCell
          title="Strict mode"
          subtitle="Required for discharge, medication, dosage"
          leading={<IconShieldCheck size={18} color={IOS.orange} />}
          trailing={
            <IOSToggle
              checked={strictClarity}
              onChange={setStrictClarity}
              tint={IOS.orange}
            />
          }
          noBorder
        />
      </IOSSection>

      <div style={{ padding: "0 16px" }}>
        <IOSButton
          onClick={onContinue}
          leading={
            crossDevice ? <IconDeviceTablet size={14} /> : <IconArrowRight size={14} />
          }
        >
          {crossDevice ? "Send consent to iPad" : "Hand phone to patient"}
        </IOSButton>
      </div>
    </div>
  );
}

/* ===========================================================
   CONSENT — patient-facing
   =========================================================== */
function ConsentView({
  patient,
  language,
  crossDevice,
  onAccept,
  onHuman,
  onBack,
}: {
  patient: string;
  language: string;
  crossDevice: boolean;
  onAccept: () => void;
  onHuman: () => void;
  onBack: () => void;
}) {
  /* Cross-Device ON: patient reads consent on iPad. iPhone (clinician's) shows English waiting state. */
  if (crossDevice) {
    return (
      <ClinicianWaitingForConsent
        patient={patient}
        language={language}
        onOverride={onAccept}
        onCancel={onBack}
      />
    );
  }

  return (
    <div
      style={{
        background: IOS.systemBg,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ background: IOS.groupedBg }}>
        <IOSNavBar
          title=""
          leading={
            <button
              onClick={onBack}
              style={{
                border: "none",
                background: "transparent",
                color: IOS.blue,
                fontSize: 17,
                cursor: "pointer",
                padding: 0,
                display: "inline-flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              <IconChevronLeft size={20} stroke={2.5} />
              Back
            </button>
          }
        />
      </div>

      <div
        style={{
          flex: 1,
          padding: "20px 24px 24px",
          textAlign: "center",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 18,
            background: `linear-gradient(135deg, ${IOS.blue}, ${IOS.teal})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 20px",
            boxShadow: "0 8px 24px -4px rgba(0,122,255,0.4)",
          }}
        >
          <IconShieldCheck size={32} color="white" stroke={2.2} />
        </div>

        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: "-0.022em",
            marginBottom: 8,
          }}
        >
          Hola {patient.split(" ")[0]}
        </div>
        <div style={{ fontSize: 17, lineHeight: 1.4, marginBottom: 16 }}>
          Vamos a usar un traductor de IA para hablar con usted.
        </div>

        <div
          style={{
            display: "flex",
            gap: 6,
            justifyContent: "center",
            marginBottom: 20,
          }}
        >
          <IOSChip color={IOS.blue} leading={<IconVolume size={11} />}>
            Escuchar
          </IOSChip>
          <IOSChip color={IOS.indigo} leading={<IconLanguage size={11} />}>
            {language}
          </IOSChip>
        </div>

        <div
          style={{
            background: IOS.groupedBg,
            borderRadius: 12,
            padding: "12px 14px",
            textAlign: "left",
            marginBottom: 20,
          }}
        >
          <PromiseRow
            icon={<IconCheck size={14} color={IOS.green} />}
            text="La traducción es en tiempo real"
          />
          <PromiseRow
            icon={<IconLock size={14} color={IOS.green} />}
            text="Sus palabras NO se guardan a menos que el enfermero lo pida"
          />
          <PromiseRow
            icon={<IconHeadphones size={14} color={IOS.green} />}
            text="Puede pedir un intérprete humano en cualquier momento"
            noBorder
          />
        </div>

        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
          <IOSButton onClick={onAccept}>Sí, entiendo</IOSButton>
          <IOSButton variant="gray" onClick={onHuman}>
            Necesito un humano
          </IOSButton>
        </div>
      </div>
    </div>
  );
}

function ClinicianWaitingForConsent({
  patient,
  language,
  onOverride,
  onCancel,
}: {
  patient: string;
  language: string;
  onOverride: () => void;
  onCancel: () => void;
}) {
  return (
    <div
      style={{
        background: IOS.systemBg,
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ background: IOS.groupedBg }}>
        <IOSNavBar
          title=""
          leading={
            <button
              onClick={onCancel}
              style={{
                border: "none",
                background: "transparent",
                color: IOS.blue,
                fontSize: 17,
                cursor: "pointer",
                padding: 0,
                display: "inline-flex",
                alignItems: "center",
                gap: 2,
              }}
            >
              <IconChevronLeft size={20} stroke={2.5} />
              Back
            </button>
          }
        />
      </div>

      <div
        style={{
          flex: 1,
          padding: "8px 24px 24px",
          display: "flex",
          flexDirection: "column",
          textAlign: "center",
        }}
      >
        {/* Animated iPad pulse */}
        <div
          style={{
            margin: "12px auto 16px",
            width: 96,
            height: 96,
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 20,
              background: `linear-gradient(135deg, ${IOS.blue}, ${IOS.indigo})`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 12px 24px -6px rgba(0,122,255,0.4)",
              zIndex: 2,
            }}
          >
            <IconDeviceTablet size={36} color="white" />
          </div>
          <div
            style={{
              position: "absolute",
              inset: 0,
              borderRadius: 24,
              border: `2px solid ${hexA(IOS.blue, 0.3)}`,
              animation: "pulse 2s ease-out infinite",
            }}
          />
          <style jsx>{`
            @keyframes pulse {
              0% { transform: scale(0.85); opacity: 1; }
              100% { transform: scale(1.2); opacity: 0; }
            }
          `}</style>
        </div>

        <div
          style={{
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "-0.022em",
            marginBottom: 6,
          }}
        >
          Waiting for patient consent
        </div>
        <div
          style={{
            fontSize: 15,
            color: IOS.secondaryLabel,
            lineHeight: 1.4,
            marginBottom: 16,
            paddingInline: 8,
          }}
        >
          {patient.split(" ")[0]} is reading the consent on the iPad in {language}.
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginBottom: 18 }}>
          <IOSChip color={IOS.green} leading={<IconCheck size={11} />}>
            Avg 10 seconds
          </IOSChip>
        </div>

        <div
          style={{
            background: IOS.groupedBg,
            borderRadius: 12,
            padding: "12px 14px",
            textAlign: "left",
            marginBottom: 8,
          }}
        >
          <WaitStep n={1} text="Patient reads consent on the iPad" done />
          <WaitStep n={2} text="Audio playback if requested" pending />
          <WaitStep
            n={3}
            text={`Patient taps "Sí, entiendo" to confirm`}
            pending
          />
        </div>

        <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
          <IOSButton
            variant="tinted"
            onClick={onOverride}
            leading={<IconUserCheck size={14} />}
          >
            Verbal consent given · proceed
          </IOSButton>
          <IOSButton variant="gray" onClick={onCancel}>
            Cancel session
          </IOSButton>
        </div>
      </div>
    </div>
  );
}

function WaitStep({
  n,
  text,
  done,
  pending,
}: {
  n: number;
  text: string;
  done?: boolean;
  pending?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        padding: "6px 0",
        borderBottom: n < 3 ? `0.5px solid ${IOS.opaqueSeparator}` : undefined,
      }}
    >
      <div
        style={{
          width: 20,
          height: 20,
          borderRadius: 999,
          background: done ? IOS.green : pending ? IOS.fillTertiary : "transparent",
          color: done ? "white" : IOS.secondaryLabel,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 10,
          fontWeight: 700,
          flexShrink: 0,
        }}
      >
        {done ? <IconCheck size={11} stroke={3} /> : n}
      </div>
      <div
        style={{
          fontSize: 13,
          color: done ? IOS.label : IOS.secondaryLabel,
          lineHeight: 1.35,
        }}
      >
        {text}
      </div>
    </div>
  );
}

function PromiseRow({
  icon,
  text,
  noBorder,
}: {
  icon: React.ReactNode;
  text: string;
  noBorder?: boolean;
}) {
  return (
    <div
      style={{
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
        padding: "8px 0",
        borderBottom: noBorder ? undefined : `0.5px solid ${IOS.opaqueSeparator}`,
      }}
    >
      <div style={{ paddingTop: 1 }}>{icon}</div>
      <div style={{ fontSize: 13, lineHeight: 1.4 }}>{text}</div>
    </div>
  );
}

/* ===========================================================
   LIVE — chat-style interface
   =========================================================== */
function LiveView({
  patient,
  language,
  room,
  messages,
  elapsed,
  listening,
  paused,
  crossDevice,
  chosenMeaning,
  onMirror,
  onClarity,
  onHuman,
  onPause,
  onEnd,
  onSettings,
  onMicTap,
}: {
  patient: string;
  language: string;
  room: string;
  messages: TranscriptLine[];
  elapsed: string;
  listening: boolean;
  paused: boolean;
  crossDevice: boolean;
  chosenMeaning: string;
  onMirror: (m: TranscriptLine) => void;
  onClarity: () => void;
  onHuman: () => void;
  onPause: () => void;
  onEnd: () => void;
  onSettings: () => void;
  onMicTap: () => void;
}) {
  void chosenMeaning;
  void paused;
  return (
    <>
      {/* HEADER */}
      <div
        style={{
          background: IOS.groupedBg,
          borderBottom: `0.5px solid ${IOS.opaqueSeparator}`,
          flexShrink: 0,
        }}
      >
        <IOSNavBar
          title={patient}
          leading={
            <button
              onClick={onEnd}
              style={{
                border: "none",
                background: "transparent",
                display: "inline-flex",
                alignItems: "center",
                color: IOS.blue,
                fontSize: 17,
                cursor: "pointer",
                padding: 0,
                gap: 2,
              }}
            >
              <IconChevronLeft size={20} stroke={2.5} />
            </button>
          }
          trailing={
            <button
              onClick={onSettings}
              style={{
                border: "none",
                background: "transparent",
                color: IOS.blue,
                cursor: "pointer",
                padding: 0,
              }}
            >
              <IconSettings size={20} />
            </button>
          }
        />
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            paddingBottom: 4,
            marginTop: -6,
            fontSize: 12,
            color: IOS.secondaryLabel,
          }}
        >
          {language} · {room}
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: 6,
            paddingBottom: 8,
            flexWrap: "wrap",
          }}
        >
          <IOSChip color={IOS.green} leading={<IconLock size={10} />}>
            Encrypted
          </IOSChip>
          {crossDevice && (
            <IOSChip color={IOS.blue} leading={<IconDeviceTablet size={10} />}>
              iPad mirror
            </IOSChip>
          )}
          <IOSChip color={IOS.secondaryLabel} bg="rgba(120,120,128,0.12)">
            {elapsed}
          </IOSChip>
        </div>
      </div>

      {/* CONVERSATION FEED */}
      <div
        style={{
          flex: 1,
          overflow: "auto",
          background: IOS.systemBg,
          padding: "10px 12px",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <DateSeparator label="Today · 14:32" />
        {messages
          .filter((m) => m.speaker !== "system")
          .map((m) => (
            <ChatBubble
              key={m.id}
              line={m}
              onMirror={() => onMirror(m)}
              onClarity={onClarity}
            />
          ))}

        {listening && (
          <div
            style={{
              alignSelf: "flex-end",
              maxWidth: "70%",
              background: IOS.fillTertiary,
              borderRadius: 18,
              padding: "8px 12px",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <PulseDots />
            <span style={{ fontSize: 12, color: IOS.secondaryLabel }}>
              Listening...
            </span>
          </div>
        )}
      </div>

      {/* SMART REPLIES */}
      <div
        style={{
          flexShrink: 0,
          background: IOS.systemBg,
          borderTop: `0.5px solid ${IOS.opaqueSeparator}`,
          padding: "8px 12px",
        }}
      >
        <div style={{ display: "flex", gap: 6, overflowX: "auto" }}>
          {[
            "On a scale of 1–10?",
            "How long has it been?",
            "Sharp or dull?",
            "Any nausea?",
            "Allergies?",
          ].map((q) => (
            <button
              key={q}
              style={{
                padding: "6px 12px",
                borderRadius: 999,
                border: `0.5px solid ${IOS.opaqueSeparator}`,
                background: IOS.systemBg,
                color: IOS.blue,
                fontSize: 13,
                fontWeight: 500,
                cursor: "pointer",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* ACTION BAR */}
      <div
        style={{
          flexShrink: 0,
          background: IOS.groupedBg,
          borderTop: `0.5px solid ${IOS.opaqueSeparator}`,
          padding: "10px 16px 12px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 8,
        }}
      >
        <ActionButton
          icon={<IconHeadphones size={16} />}
          label="Human"
          onClick={onHuman}
          tint={IOS.purple}
        />
        <button
          onClick={onMicTap}
          style={{
            position: "relative",
            width: 64,
            height: 64,
            borderRadius: 999,
            border: "none",
            cursor: "pointer",
            background: listening
              ? `linear-gradient(135deg, ${IOS.blue}, ${IOS.teal})`
              : "rgba(120,120,128,0.12)",
            color: listening ? "white" : IOS.label,
            boxShadow: listening
              ? `0 10px 24px -6px ${hexA(IOS.blue, 0.55)}`
              : "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 200ms",
          }}
        >
          <IconMicrophone size={26} />
          {listening && (
            <div
              style={{
                position: "absolute",
                inset: -4,
                borderRadius: 999,
                border: `2px solid ${hexA(IOS.blue, 0.3)}`,
                animation: "pulse 1.6s ease-out infinite",
                pointerEvents: "none",
              }}
            />
          )}
        </button>
        <ActionButton
          icon={paused ? <IconPlayerPlay size={16} /> : <IconPlayerPause size={16} />}
          label={paused ? "Resume" : "Pause"}
          onClick={onPause}
          tint={IOS.label}
        />
      </div>

      <div
        style={{
          flexShrink: 0,
          background: IOS.groupedBg,
          paddingBottom: 12,
          paddingInline: 16,
        }}
      >
        <IOSButton
          variant="tinted"
          tint={IOS.red}
          destructive
          leading={<IconPlayerStop size={14} />}
          onClick={onEnd}
          size="md"
        >
          End session
        </IOSButton>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.8; }
          70% { transform: scale(1.3); opacity: 0; }
          100% { transform: scale(1.3); opacity: 0; }
        }
      `}</style>
    </>
  );
}

function ActionButton({
  icon,
  label,
  onClick,
  tint,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  tint: string;
}) {
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 2,
        background: "transparent",
        border: "none",
        cursor: "pointer",
        color: tint,
        padding: 6,
      }}
    >
      <div
        style={{
          width: 40,
          height: 40,
          borderRadius: 999,
          background: hexA(tint, 0.12),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {icon}
      </div>
      <span style={{ fontSize: 10, fontWeight: 500, color: IOS.secondaryLabel }}>
        {label}
      </span>
    </button>
  );
}

function DateSeparator({ label }: { label: string }) {
  return (
    <div
      style={{
        textAlign: "center",
        fontSize: 11,
        color: IOS.secondaryLabel,
        padding: "8px 0 4px",
      }}
    >
      {label}
    </div>
  );
}

function PulseDots() {
  return (
    <span style={{ display: "inline-flex", gap: 3 }}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{
            width: 5,
            height: 5,
            borderRadius: 999,
            background: IOS.secondaryLabel,
            animation: "bounce 1.2s ease-in-out infinite",
            animationDelay: `${i * 0.15}s`,
            display: "inline-block",
          }}
        />
      ))}
      <style jsx>{`
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
          30% { transform: translateY(-3px); opacity: 1; }
        }
      `}</style>
    </span>
  );
}

function ChatBubble({
  line,
  onMirror,
  onClarity,
}: {
  line: TranscriptLine;
  onMirror: () => void;
  onClarity: () => void;
}) {
  const isClinician = line.speaker === "clinician";
  const flagged = !!line.clarityFlag;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: isClinician ? "flex-end" : "flex-start",
        maxWidth: "82%",
        alignSelf: isClinician ? "flex-end" : "flex-start",
      }}
    >
      {flagged && (
        <div
          onClick={onClarity}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
            padding: "2px 8px",
            borderRadius: 999,
            background: hexA(IOS.orange, 0.15),
            marginBottom: 4,
            cursor: "pointer",
          }}
        >
          <IconAlertTriangle size={9} color={IOS.orange} />
          <span style={{ fontSize: 10, fontWeight: 600, color: IOS.orange }}>
            Clarity · {line.clarityFlag?.chosenMeaning.split(" (")[0]}
          </span>
        </div>
      )}

      {/* iPhone is the clinician's device — lead with English regardless of speaker.
          For clinician messages: original (English) on top, translated (Spanish) faded below.
          For patient messages: translated (English) on top, original (Spanish) italic below. */}
      <div
        style={{
          background: isClinician ? IOS.blue : "#E9E9EB",
          color: isClinician ? "white" : IOS.label,
          borderRadius: 18,
          padding: "8px 12px",
          fontSize: 14,
          lineHeight: 1.35,
          boxShadow: flagged ? `0 0 0 1.5px ${IOS.orange}` : undefined,
        }}
      >
        <div style={{ fontWeight: 500 }}>
          {isClinician ? line.original : line.translated}
        </div>
        <div
          style={{
            height: 0.5,
            background: isClinician
              ? "rgba(255,255,255,0.35)"
              : IOS.opaqueSeparator,
            margin: "5px 0",
          }}
        />
        <div
          style={{
            fontSize: 12,
            opacity: 0.7,
            fontStyle: "italic",
          }}
        >
          {isClinician ? line.translated : line.original}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 6,
          marginTop: 3,
          paddingInline: 4,
        }}
      >
        <span style={{ fontSize: 10, color: IOS.tertiaryLabel }}>
          {line.timestamp}
        </span>
        {isClinician && (
          <button
            onClick={onMirror}
            style={{
              background: "transparent",
              border: "none",
              padding: 0,
              cursor: "pointer",
              color: IOS.blue,
              fontSize: 11,
              fontWeight: 500,
              display: "inline-flex",
              alignItems: "center",
              gap: 2,
            }}
          >
            <IconLanguage size={10} />
            Show patient
          </button>
        )}
      </div>
    </div>
  );
}

/* ===========================================================
   END — saved screen
   =========================================================== */
function EndView({
  patient,
  language,
  duration,
  hash,
  onHome,
}: {
  patient: string;
  language: string;
  duration: string;
  hash: string;
  onHome: () => void;
}) {
  return (
    <div style={{ background: IOS.groupedBg, height: "100%", overflowY: "auto", paddingBottom: 24 }}>
      <IOSNavBar
        title=""
        trailing={
          <button
            onClick={onHome}
            style={{
              border: "none",
              background: "transparent",
              color: IOS.blue,
              fontSize: 17,
              fontWeight: 600,
              cursor: "pointer",
              padding: 0,
            }}
          >
            Done
          </button>
        }
      />

      <div style={{ textAlign: "center", padding: "16px 16px 24px" }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 999,
            background: "rgba(52,199,89,0.15)",
            margin: "0 auto 12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <IconCheck size={26} color={IOS.green} stroke={3} />
        </div>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: "-0.022em" }}>
          Saved to chart
        </div>
        <div style={{ fontSize: 13, color: IOS.secondaryLabel, marginTop: 4 }}>
          {patient} · {language} · {duration}
        </div>
      </div>

      <IOSSection header="Summary">
        <IOSCell title="Exchanges" value="12" />
        <IOSCell
          title="Clarity flags resolved"
          value={<span style={{ color: IOS.orange, fontWeight: 600 }}>2</span>}
        />
        <IOSCell title="Human interpreter" value="0 min" />
        <IOSCell title="Duration" value={duration} noBorder />
      </IOSSection>

      <IOSSection
        header="Audit trail"
        footer="Records retained for 6 years (HIPAA minimum). Hash verifies tamper-evidence."
      >
        <IOSCell
          title="Encryption"
          value={
            <span style={{ color: IOS.green, display: "inline-flex", alignItems: "center", gap: 4 }}>
              <IconCheck size={13} stroke={3} />
              Verified
            </span>
          }
          leading={<IconLock size={18} color={IOS.green} />}
        />
        <IOSCell
          title="Consent"
          value={<span style={{ color: IOS.green }}>14:32:05</span>}
          leading={<IconUserCheck size={18} color={IOS.green} />}
        />
        <IOSCell title="Transcript hash" subtitle={hash} chevron />
        <IOSCell title="Saved to Epic chart" value={duration} noBorder />
      </IOSSection>

      <div style={{ padding: "0 16px", display: "flex", flexDirection: "column", gap: 8 }}>
        <IOSButton leading={<IconSignature size={14} />}>
          Export tamper-evident PDF
        </IOSButton>
        <IOSButton variant="gray" onClick={onHome} leading={<IconArrowLeft size={14} />}>
          Back to Today
        </IOSButton>
      </div>
    </div>
  );
}

/* ===========================================================
   SHEETS
   =========================================================== */
function SettingsSheet({
  open,
  onClose,
  retain,
  setRetain,
  strictClarity,
  setStrictClarity,
  crossDevice,
  setCrossDevice,
  encType,
  setEncType,
}: {
  open: boolean;
  onClose: () => void;
  retain: boolean;
  setRetain: (v: boolean) => void;
  strictClarity: boolean;
  setStrictClarity: (v: boolean) => void;
  crossDevice: boolean;
  setCrossDevice: (v: boolean) => void;
  encType: EncounterType;
  setEncType: (v: EncounterType) => void;
}) {
  return (
    <IOSSheet open={open} onClose={onClose} title="Session settings">
      <div style={{ padding: "10px 0" }}>
        <IOSSection header="Encounter type">
          <div style={{ padding: "10px 12px" }}>
            <IOSSegmented<EncounterType>
              value={encType}
              onChange={setEncType}
              options={[
                { value: "triage", label: "Triage" },
                { value: "bedside", label: "Bedside" },
                { value: "discharge", label: "Discharge" },
              ]}
            />
          </div>
        </IOSSection>

        <IOSSection header="Security">
          <IOSCell
            title="Save transcript to chart"
            trailing={<IOSToggle checked={retain} onChange={setRetain} />}
            noBorder
          />
        </IOSSection>

        <IOSSection header="Cross-device">
          <IOSCell
            title="Mirror to iPad"
            trailing={
              <IOSToggle
                checked={crossDevice}
                onChange={setCrossDevice}
                tint={IOS.blue}
              />
            }
            noBorder
          />
        </IOSSection>

        <IOSSection header="Clinical Clarity">
          <IOSCell
            title="Strict mode"
            trailing={
              <IOSToggle
                checked={strictClarity}
                onChange={setStrictClarity}
                tint={IOS.orange}
              />
            }
            noBorder
          />
        </IOSSection>

        <div style={{ padding: "8px 16px 12px" }}>
          <IOSButton onClick={onClose}>Done</IOSButton>
        </div>
      </div>
    </IOSSheet>
  );
}

function ClarityContent({
  chosen,
  onChoose,
  onClose,
}: {
  chosen: string;
  onChoose: (v: string) => void;
  onClose: () => void;
}) {
  const options = [
    { v: "Leave the hospital (dar de alta)", hint: "Most common in bedside" },
    { v: "Bodily fluid (secreción)", hint: "OB-GYN, wound care" },
    { v: "Electrical (descarga)", hint: "Cardiology / defibrillator" },
  ];
  return (
    <div style={{ padding: "12px 16px 4px" }}>
      <IOSCallout tint={IOS.orange} icon={<IconAlertTriangle size={14} />}>
        <b>“discharge”</b> has 3 medical meanings in Spanish. Confirm which one you mean.
      </IOSCallout>

      <div
        style={{
          marginTop: 14,
          marginBottom: 6,
          fontSize: 12,
          color: IOS.secondaryLabel,
          fontWeight: 600,
          letterSpacing: "0.04em",
          textTransform: "uppercase",
        }}
      >
        You said
      </div>
      <div
        style={{
          background: IOS.systemBg,
          padding: "10px 14px",
          borderRadius: 10,
          fontSize: 15,
          marginBottom: 16,
          boxShadow: `0 0 0 0.5px ${IOS.opaqueSeparator}`,
        }}
      >
        “We&apos;ll discharge you tomorrow.”
      </div>

      <div
        style={{
          background: IOS.systemBg,
          borderRadius: 10,
          overflow: "hidden",
          marginBottom: 14,
          boxShadow: `0 0 0 0.5px ${IOS.opaqueSeparator}`,
        }}
      >
        {options.map((o, i) => {
          const active = chosen === o.v;
          return (
            <div
              key={o.v}
              onClick={() => onChoose(o.v)}
              style={{
                padding: "11px 16px",
                borderBottom:
                  i < options.length - 1
                    ? `0.5px solid ${IOS.opaqueSeparator}`
                    : undefined,
                background: active ? "rgba(0,122,255,0.06)" : undefined,
                display: "flex",
                alignItems: "center",
                gap: 12,
                cursor: "pointer",
              }}
            >
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 999,
                  border: active
                    ? `2px solid ${IOS.blue}`
                    : `1px solid ${IOS.opaqueSeparator}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {active && (
                  <div
                    style={{
                      width: 12,
                      height: 12,
                      borderRadius: 999,
                      background: IOS.blue,
                    }}
                  />
                )}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 15, fontWeight: active ? 600 : 400 }}>
                  {o.v}
                </div>
                <div style={{ fontSize: 12, color: IOS.secondaryLabel, marginTop: 2 }}>
                  {o.hint}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <IOSButton variant="gray" onClick={onClose}>
          Rephrase
        </IOSButton>
        <IOSButton onClick={onClose}>Confirm</IOSButton>
      </div>
    </div>
  );
}

function HumanContent({ onClose }: { onClose: () => void }) {
  return (
    <div style={{ padding: "16px 16px 4px" }}>
      <div style={{ textAlign: "center", padding: "12px 0 16px" }}>
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 999,
            background: "rgba(175,82,222,0.12)",
            margin: "0 auto 10px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <IconHeadphones size={26} color={IOS.purple} />
        </div>
        <div style={{ fontSize: 17, fontWeight: 600 }}>
          Connecting Spanish · Medical certified
        </div>
        <div style={{ fontSize: 13, color: IOS.secondaryLabel, marginTop: 4 }}>
          Average wait: 11 seconds · Position 1
        </div>
      </div>

      <IOSCallout tint={IOS.blue} icon={<IconSparkles size={14} />}>
        AI translation stays on while you wait.
      </IOSCallout>

      <div
        style={{
          background: IOS.systemBg,
          borderRadius: 10,
          padding: "12px 14px",
          marginTop: 12,
          marginBottom: 16,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 10,
          boxShadow: `0 0 0 0.5px ${IOS.opaqueSeparator}`,
        }}
      >
        <div style={{ fontSize: 13, lineHeight: 1.35 }}>
          Espere un momento por favor — un intérprete humano está conectando.
        </div>
        <button
          style={{
            width: 32,
            height: 32,
            borderRadius: 999,
            border: "none",
            background: "rgba(0,122,255,0.12)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <IconPlayerPlay size={14} color={IOS.blue} />
        </button>
      </div>

      <IOSButton variant="gray" onClick={onClose} leading={<IconX size={14} />}>
        Cancel · keep using AI
      </IOSButton>
      <div style={{ height: 8 }} />
    </div>
  );
}

function EndConfirmContent({
  onSave,
  onDiscard,
  onCancel,
}: {
  onSave: () => void;
  onDiscard: () => void;
  onCancel: () => void;
}) {
  return (
    <div style={{ padding: "12px 16px 4px" }}>
      <IOSCallout tint={IOS.blue} icon={<IconShieldCheck size={14} />}>
        Audit log is always retained for 6 years. Transcript is optional.
      </IOSCallout>

      <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 8 }}>
        <IOSButton onClick={onSave} leading={<IconSignature size={14} />}>
          Save to chart & end
        </IOSButton>
        <IOSButton variant="gray" onClick={onDiscard}>
          End without saving transcript
        </IOSButton>
        <IOSButton variant="plain" onClick={onCancel}>
          Cancel
        </IOSButton>
      </div>
    </div>
  );
}

function MirrorOverlay({
  line,
  language,
  onClose,
}: {
  line: TranscriptLine;
  language: string;
  onClose: () => void;
}) {
  return (
    <div
      onClick={onClose}
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(180deg, ${IOS.blue}, ${IOS.indigo})`,
        zIndex: 200,
        display: "flex",
        flexDirection: "column",
        padding: 24,
        color: "white",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, opacity: 0.9 }}>
          <IconLanguage size={13} />
          For patient · {language}
        </div>
        <button
          onClick={onClose}
          style={{
            width: 36,
            height: 36,
            borderRadius: 999,
            border: "none",
            background: "rgba(255,255,255,0.18)",
            color: "white",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <IconX size={18} />
        </button>
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          gap: 16,
        }}
      >
        <IconVolume size={28} style={{ opacity: 0.7 }} />
        <div
          style={{
            fontSize: 26,
            fontWeight: 600,
            lineHeight: 1.25,
            letterSpacing: "-0.015em",
          }}
        >
          {line.translated}
        </div>
        <div style={{ fontSize: 13, opacity: 0.7, fontStyle: "italic" }}>
          {line.original}
        </div>
      </div>

      <div style={{ textAlign: "center", fontSize: 12, opacity: 0.7 }}>
        Tap anywhere to return
      </div>
    </div>
  );
}

/* ===========================================================
   iPad patient-facing display (visible when Cross-Device is ON)
   =========================================================== */
function IPadPatientView({
  phase,
  patient,
  language,
  elapsed,
  latestClinician,
  onConsentYes,
  onMic,
}: {
  phase: Phase;
  patient: string;
  language: string;
  elapsed: string;
  latestClinician: TranscriptLine | undefined;
  onConsentYes: () => void;
  onMic: () => void;
}) {
  /* Patient sees a calm, large-text bedside display.
     Waiting state during Home/Setup, full consent during Consent,
     live caption during Live, thank-you during End. */

  if (phase === "home" || phase === "setup") {
    return (
      <div
        style={{
          height: "100%",
          background: `linear-gradient(180deg, ${IOS.groupedBg}, ${IOS.systemBg})`,
          display: "flex",
          flexDirection: "column",
          padding: 48,
          textAlign: "center",
          alignItems: "center",
          justifyContent: "center",
          gap: 20,
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            borderRadius: 20,
            background: `linear-gradient(135deg, ${IOS.blue}, ${IOS.indigo})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 10px 24px -4px rgba(0,122,255,0.45)",
          }}
        >
          <IconLanguage size={36} color="white" />
        </div>
        <div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 700,
              letterSpacing: "-0.022em",
              marginBottom: 6,
            }}
          >
            Bienvenido
          </div>
          <div style={{ fontSize: 17, color: IOS.secondaryLabel, lineHeight: 1.4 }}>
            Esperando a su enfermera para empezar la conversación.
          </div>
        </div>
        <BedsidePulse />
        <DeviceSyncFooter language={language} />
      </div>
    );
  }

  if (phase === "consent") {
    return (
      <div
        style={{
          height: "100%",
          background: `linear-gradient(180deg, ${IOS.systemBg}, ${IOS.groupedBg})`,
          display: "flex",
          flexDirection: "column",
          padding: 48,
          textAlign: "center",
          alignItems: "center",
          gap: 16,
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            borderRadius: 24,
            background: `linear-gradient(135deg, ${IOS.blue}, ${IOS.teal})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "16px 0 8px",
            boxShadow: "0 14px 32px -6px rgba(0,122,255,0.45)",
          }}
        >
          <IconShieldCheck size={42} color="white" stroke={2.2} />
        </div>
        <div
          style={{
            fontSize: 36,
            fontWeight: 700,
            letterSpacing: "-0.022em",
          }}
        >
          Hola {patient.split(" ")[0]}
        </div>
        <div style={{ fontSize: 19, lineHeight: 1.4 }}>
          Vamos a usar un traductor de IA para hablar con usted.
        </div>

        <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
          <IOSChip color={IOS.blue} leading={<IconVolume size={11} />}>
            Escuchar
          </IOSChip>
          <IOSChip color={IOS.indigo} leading={<IconLanguage size={11} />}>
            {language}
          </IOSChip>
        </div>

        <div
          style={{
            background: IOS.groupedBg,
            borderRadius: 14,
            padding: "16px 18px",
            textAlign: "left",
            width: "100%",
            maxWidth: 380,
            marginTop: 8,
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <IPadPromiseRow icon={<IconCheck size={16} color={IOS.green} />} text="La traducción es en tiempo real" />
          <IPadPromiseRow
            icon={<IconLock size={16} color={IOS.green} />}
            text="Sus palabras NO se guardan a menos que el enfermero lo pida"
          />
          <IPadPromiseRow
            icon={<IconHeadphones size={16} color={IOS.green} />}
            text="Puede pedir un intérprete humano en cualquier momento"
          />
        </div>

        <div
          style={{
            display: "flex",
            gap: 10,
            width: "100%",
            maxWidth: 380,
            marginTop: 8,
          }}
        >
          <button
            onClick={onConsentYes}
            style={{
              flex: 1,
              padding: "14px 16px",
              borderRadius: 14,
              border: "none",
              background: `linear-gradient(135deg, ${IOS.blue}, ${IOS.teal})`,
              color: "white",
              fontSize: 17,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Sí, entiendo
          </button>
          <button
            style={{
              flex: 1,
              padding: "14px 16px",
              borderRadius: 14,
              border: "none",
              background: IOS.fillTertiary,
              color: IOS.label,
              fontSize: 17,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Necesito un humano
          </button>
        </div>

        <div style={{ marginTop: "auto", width: "100%" }}>
          <DeviceSyncFooter language={language} />
        </div>
      </div>
    );
  }

  if (phase === "live") {
    return (
      <div
        style={{
          height: "100%",
          background: `linear-gradient(180deg, ${IOS.systemBg}, ${IOS.groupedBg})`,
          display: "flex",
          flexDirection: "column",
          padding: "32px 40px 28px",
        }}
      >
        {/* Top: source */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 10px",
              borderRadius: 999,
              background: hexA(IOS.green, 0.12),
            }}
          >
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                background: IOS.green,
              }}
            />
            <span
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: IOS.green,
              }}
            >
              Maya está hablando
            </span>
          </div>
          <div
            style={{
              fontSize: 12,
              color: IOS.secondaryLabel,
              fontFamily: "ui-monospace, SFMono-Regular, monospace",
            }}
          >
            {elapsed}
          </div>
        </div>

        <div
          style={{
            fontSize: 13,
            color: IOS.secondaryLabel,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
            fontWeight: 600,
            marginBottom: 8,
          }}
        >
          Su enfermera dice:
        </div>

        <div
          style={{
            background: IOS.systemBg,
            borderRadius: 18,
            padding: "24px 24px",
            boxShadow: `0 0 0 0.5px ${IOS.opaqueSeparator}`,
            marginBottom: 18,
          }}
        >
          <div
            style={{
              fontSize: 30,
              fontWeight: 600,
              lineHeight: 1.25,
              letterSpacing: "-0.018em",
            }}
          >
            “{latestClinician?.translated ?? "¿Dónde le duele más?"}”
          </div>
          <div
            style={{
              height: 0.5,
              background: IOS.opaqueSeparator,
              margin: "12px 0",
            }}
          />
          <div
            style={{
              fontSize: 14,
              color: IOS.secondaryLabel,
              fontStyle: "italic",
            }}
          >
            {latestClinician?.original ?? "Where does it hurt the most?"}
          </div>
        </div>

        {/* Patient mic */}
        <div
          style={{
            background: IOS.systemBg,
            borderRadius: 18,
            padding: "22px 18px",
            textAlign: "center",
            boxShadow: `0 0 0 0.5px ${IOS.opaqueSeparator}`,
          }}
        >
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: IOS.blue,
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: 10,
            }}
          >
            ─ Su turno para hablar ─
          </div>
          <button
            onClick={onMic}
            style={{
              width: 84,
              height: 84,
              borderRadius: 999,
              border: "none",
              background: `linear-gradient(135deg, ${IOS.blue}, ${IOS.teal})`,
              color: "white",
              boxShadow: `0 10px 28px -6px ${hexA(IOS.blue, 0.55)}`,
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconMicrophone size={36} />
          </button>
          <div style={{ fontSize: 14, color: IOS.secondaryLabel, marginTop: 8 }}>
            Toque para hablar en {language}
          </div>
        </div>

        <div
          style={{
            marginTop: "auto",
            paddingTop: 16,
            display: "flex",
            gap: 8,
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <DeviceSyncFooter language={language} />
          <button
            style={{
              padding: "8px 14px",
              borderRadius: 999,
              border: "none",
              background: hexA(IOS.red, 0.12),
              color: IOS.red,
              fontSize: 13,
              fontWeight: 600,
              display: "inline-flex",
              alignItems: "center",
              gap: 4,
              cursor: "pointer",
            }}
          >
            <IconHeadphones size={13} />
            Llamar enfermera
          </button>
        </div>
      </div>
    );
  }

  /* phase === "end" */
  return (
    <div
      style={{
        height: "100%",
        background: `linear-gradient(180deg, ${IOS.systemBg}, ${IOS.groupedBg})`,
        display: "flex",
        flexDirection: "column",
        padding: 48,
        textAlign: "center",
        alignItems: "center",
        justifyContent: "center",
        gap: 18,
      }}
    >
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: 999,
          background: hexA(IOS.green, 0.15),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <IconCheck size={42} color={IOS.green} stroke={3} />
      </div>
      <div
        style={{
          fontSize: 32,
          fontWeight: 700,
          letterSpacing: "-0.022em",
        }}
      >
        Gracias
      </div>
      <div style={{ fontSize: 17, color: IOS.secondaryLabel, maxWidth: 340 }}>
        Su consulta ha terminado. Su enfermera estará con usted pronto.
      </div>
      <div style={{ marginTop: "auto", width: "100%" }}>
        <DeviceSyncFooter language={language} />
      </div>
    </div>
  );
}

function IPadPromiseRow({
  icon,
  text,
}: {
  icon: React.ReactNode;
  text: string;
}) {
  return (
    <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
      <div style={{ paddingTop: 2 }}>{icon}</div>
      <div style={{ fontSize: 14, lineHeight: 1.4 }}>{text}</div>
    </div>
  );
}

function DeviceSyncFooter({ language }: { language: string }) {
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "6px 10px",
        borderRadius: 999,
        background: IOS.fillTertiary,
        fontSize: 11,
        color: IOS.secondaryLabel,
      }}
    >
      <IconDeviceTablet size={11} />
      <span>Sincronizado con iPhone · {language}</span>
    </div>
  );
}

function BedsidePulse() {
  return (
    <div
      style={{
        position: "relative",
        width: 40,
        height: 40,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: 999,
          background: IOS.blue,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: 999,
          border: `2px solid ${hexA(IOS.blue, 0.3)}`,
          animation: "pulse 1.8s ease-out infinite",
        }}
      />
      <style jsx>{`
        @keyframes pulse {
          0% { transform: scale(0.4); opacity: 1; }
          100% { transform: scale(1.4); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

/* ===========================================================
   helpers
   =========================================================== */
function hexA(hex: string, a: number) {
  if (hex.startsWith("rgba")) return hex;
  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return `rgba(${r},${g},${b},${a})`;
}
