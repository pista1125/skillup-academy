import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, FileText, KeyRound, Loader2, Mail, Pencil, Save, Trash2, Upload, Users, Video } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { AdminLiveScheduleCard } from '@/components/admin/AdminLiveScheduleCard';
import {
  DEFAULT_LIVE_SETTINGS,
  LIVE_KIND_LABEL,
  formatFt,
  type LiveClassSettings,
} from '@/components/math/graduation/live/schedule';
import {
  deleteTeacherMaterial,
  formatSessionDate,
  liveMaterialUrl,
  saveLiveSettings,
  saveMeetLink,
  moveRegistration,
  removeRegistration,
  sendLiveNotice,
  subscribeAllRegistrations,
  subscribeLiveOrders,
  subscribeLiveSessions,
  subscribeLiveSettings,
  subscribeMeetLink,
  subscribeTeacherMaterials,
  teacherMaterialUrl,
  toLocalInputValue,
  updateLiveSession,
  uploadLiveMaterial,
  uploadTeacherMaterial,
  type LiveOrder,
  type LiveRegistration,
  type LiveSession,
  type TeacherMaterialMeta,
} from '@/services/liveClassService';

const card = 'rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6';

/** Admin: élő érettségi órák – árak, Meet-link, időpontok, órarend, PDF-ek, résztvevők. */
export function AdminLiveClassesPanel() {
  const [settings, setSettings] = useState<LiveClassSettings>(DEFAULT_LIVE_SETTINGS);
  const [meet, setMeet] = useState('');
  const [sessions, setSessions] = useState<LiveSession[] | null>(null);
  const [regs, setRegs] = useState<LiveRegistration[]>([]);
  const [saving, setSaving] = useState(false);
  const [orders, setOrders] = useState<LiveOrder[]>([]);
  const [teacher, setTeacher] = useState<Map<string, TeacherMaterialMeta>>(new Map());
  const paidTotal = useMemo(() => orders.filter((o) => o.status === 'paid').reduce((s, o) => s + o.amount, 0), [orders]);

  useEffect(() => {
    const u1 = subscribeLiveSettings(setSettings);
    const u2 = subscribeMeetLink((u) => setMeet(u || ''));
    const u3 = subscribeLiveSessions(setSessions, (e) => {
      toast.error(e.message);
      setSessions([]);
    });
    const u4 = subscribeAllRegistrations(setRegs);
    const u5 = subscribeLiveOrders(setOrders);
    const u6 = subscribeTeacherMaterials(setTeacher);
    return () => { u1(); u2(); u3(); u4(); u5(); u6(); };
  }, []);

  const regsBySession = useMemo(() => {
    const m = new Map<string, LiveRegistration[]>();
    regs.forEach((r) => m.set(r.sessionId, [...(m.get(r.sessionId) || []), r]));
    return m;
  }, [regs]);
  const uniqueStudents = useMemo(() => new Set(regs.map((r) => r.uid)).size, [regs]);

  const save = async () => {
    if (meet && !/^https:\/\/meet\.google\.com\//.test(meet.trim())) {
      toast.error('A Meet-link https://meet.google.com/… formájú legyen.');
      return;
    }
    setSaving(true);
    try {
      // Az időpontokat az órarend-kártya menti, az órákkal együtt.
      const { priceSingle, priceWeek, priceFull, registrationOpen } = settings;
      await saveLiveSettings({ priceSingle, priceWeek, priceFull, registrationOpen });
      await saveMeetLink(meet);
      toast.success('Beállítások mentve.');
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const num = (k: keyof LiveClassSettings) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setSettings((s) => ({ ...s, [k]: Number(e.target.value) || 0 }));

  const weeks = useMemo(() => {
    const m = new Map<number, LiveSession[]>();
    (sessions || []).forEach((s) => m.set(s.week, [...(m.get(s.week) || []), s]));
    return [...m.entries()].sort((a, b) => a[0] - b[0]);
  }, [sessions]);

  return (
    <div className="space-y-6">
      <div className={`${card} space-y-5`}>
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-teal-600 text-white flex items-center justify-center"><Video className="w-5 h-5" /></div>
          <div className="flex-1">
            <h4 className="font-black text-lg text-slate-800 dark:text-slate-100">Élő érettségi órák – beállítások</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {sessions?.length ?? 0} alkalom · {regs.length} regisztráció · {uniqueStudents} diák
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-3">
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300 space-y-1">
            <span>Egy alkalom (Ft)</span>
            <Input type="number" value={settings.priceSingle} onChange={num('priceSingle')} />
          </label>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300 space-y-1">
            <span>Heti pár: kedd + csütörtök (Ft)</span>
            <Input type="number" value={settings.priceWeek} onChange={num('priceWeek')} />
          </label>
          <label className="text-xs font-bold text-slate-600 dark:text-slate-300 space-y-1">
            <span>Teljes csomag, 32 alkalom (Ft)</span>
            <Input type="number" value={settings.priceFull} onChange={num('priceFull')} />
          </label>
        </div>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Összehasonlítás: 32 × {formatFt(settings.priceSingle)} = {formatFt(32 * settings.priceSingle)}, 16 × {formatFt(settings.priceWeek)} = {formatFt(16 * settings.priceWeek)}.
        </p>

        <label className="text-xs font-bold text-slate-600 dark:text-slate-300 space-y-1 block">
          <span>Google Meet-link (csak a fizetett diákok látják)</span>
          <Input placeholder="https://meet.google.com/abc-defg-hij" value={meet} onChange={(e) => setMeet(e.target.value)} />
        </label>

        <div className="flex flex-wrap items-center gap-3">
          <Switch checked={settings.registrationOpen} onCheckedChange={(v) => setSettings((s) => ({ ...s, registrationOpen: v }))} />
          <span className="text-sm font-bold text-slate-700 dark:text-slate-200">
            Regisztráció {settings.registrationOpen ? 'NYITVA' : 'zárva („Hamarosan”)'}
          </span>
          <div className="flex-1" />
          <Button onClick={save} disabled={saving} className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white">
            {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
            Mentés
          </Button>
        </div>
      </div>

      <AdminLiveScheduleCard saved={settings} sessions={sessions} regsBySession={regsBySession} />

      <BroadcastCard participantCount={uniqueStudents} />

      <div className={`${card} space-y-3`}>
        <div className="flex flex-wrap items-baseline gap-3">
          <h4 className="font-black text-lg text-slate-800 dark:text-slate-100">Megrendelések</h4>
          <span className="text-xs text-slate-500">
            {orders.filter((o) => o.status === 'paid').length} fizetett · összesen {formatFt(paidTotal)}
          </span>
        </div>
        {orders.length === 0 ? (
          <p className="text-sm text-slate-500">Még nincs megrendelés.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="text-left text-slate-400">
                <tr>
                  <th className="py-1 pr-3">Idő</th>
                  <th className="py-1 pr-3">Diák</th>
                  <th className="py-1 pr-3">Óra</th>
                  <th className="py-1 pr-3">Összeg</th>
                  <th className="py-1 pr-3">Állapot</th>
                  <th className="py-1">Számla / e-mail</th>
                </tr>
              </thead>
              <tbody className="text-slate-700 dark:text-slate-300">
                {orders.slice(0, 100).map((o) => (
                  <tr key={o.id} className="border-t border-slate-100 dark:border-slate-800">
                    <td className="py-1.5 pr-3 whitespace-nowrap">{o.createdAt?.toLocaleString('hu-HU', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }) ?? '–'}</td>
                    <td className="py-1.5 pr-3">{o.name || '–'}<div className="text-slate-400">{o.email}</div></td>
                    <td className="py-1.5 pr-3">{o.sessionCount}</td>
                    <td className="py-1.5 pr-3 whitespace-nowrap">{formatFt(o.amount)}</td>
                    <td className="py-1.5 pr-3">
                      <span className={o.status === 'paid' ? 'text-emerald-600 font-bold' : 'text-slate-400'}>
                        {o.status === 'paid' ? 'fizetve' : 'félbehagyott / folyamatban'}
                      </span>
                    </td>
                    <td className="py-1.5">
                      {o.status !== 'paid' ? '–' : (
                        <>
                          {o.invoiceId ? `🧾 ${o.invoiceId}` : <span className="text-rose-600">számla: {o.invoiceError || 'még nincs'}</span>}
                          {' · '}
                          {o.confirmationSent ? '✉️ elküldve' : <span className="text-amber-600">✉️ még nem</span>}
                        </>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className={`${card} space-y-4`}>
        <h4 className="font-black text-lg text-slate-800 dark:text-slate-100">Órarend – óránként</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400">
          Egyetlen óra áthelyezéséhez kattints a dátumára, állítsd be az új időpontot, majd Mentés.
        </p>
        {sessions === null ? (
          <Loader2 className="w-5 h-5 animate-spin text-slate-400" />
        ) : weeks.length === 0 ? (
          <p className="text-sm text-slate-500">Még nincs alkalom. Fent, az „Időpontok” kártyán hozhatod létre az órarendet.</p>
        ) : (
          weeks.map(([week, list]) => (
            <div key={week} className="space-y-2">
              <div className="text-xs font-black uppercase tracking-wide text-slate-400">{week}. hét</div>
              {list.map((s) => <SessionRow key={s.id} session={s} regs={regsBySession.get(s.id) || []} allSessions={sessions || []} regsBySession={regsBySession} teacherFile={teacher.get(s.id) || null} />)}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/** Körlevél minden résztvevőnek (aki legalább egy órát megvett). */
function BroadcastCard({ participantCount }: { participantCount: number }) {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const send = async () => {
    if (!message.trim()) return;
    if (!window.confirm(`Elküldöd a levelet mind a ${participantCount} résztvevőnek?`)) return;
    setBusy(true);
    try {
      const n = await sendLiveNotice({ kind: 'custom', subject, message });
      toast.success(`Elküldve ${n} diáknak.`);
      setSubject('');
      setMessage('');
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className={`${card} space-y-3`}>
      <h4 className="font-black text-lg text-slate-800 dark:text-slate-100">Körlevél minden résztvevőnek ({participantCount})</h4>
      <Input placeholder="Tárgy (nem kötelező)" value={subject} onChange={(e) => setSubject(e.target.value)} />
      <Textarea rows={4} placeholder="Üzenet…" value={message} onChange={(e) => setMessage(e.target.value)} />
      <Button onClick={send} disabled={busy || !message.trim() || participantCount === 0} className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white">
        {busy ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Mail className="w-4 h-4 mr-2" />}
        Küldés
      </Button>
    </div>
  );
}

function SessionRow({
  session,
  regs,
  allSessions,
  regsBySession,
  teacherFile,
}: {
  session: LiveSession;
  regs: LiveRegistration[];
  allSessions: LiveSession[];
  regsBySession: Map<string, LiveRegistration[]>;
  teacherFile: TeacherMaterialMeta | null;
}) {
  const moveTargets = (r: LiveRegistration) => {
    const now = Date.now();
    return allSessions.filter(
      (t) =>
        t.id !== session.id &&
        t.status === 'scheduled' &&
        t.startsAt.getTime() > now &&
        !(regsBySession.get(t.id) || []).some((x) => x.uid === r.uid),
    );
  };
  const [open, setOpen] = useState(false);
  const startMs = session.startsAt.getTime();
  const [title, setTitle] = useState(session.title);
  const [desc, setDesc] = useState(session.description);
  const [when, setWhen] = useState(toLocalInputValue(session.startsAt));
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const teacherRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setTitle(session.title);
    setDesc(session.description);
    setWhen(toLocalInputValue(session.startsAt));
    // Időbélyeg a Date helyett: minden frissítés új Date-et ad, és az eldobná a még nem mentett módosítást.
  }, [session.title, session.description, startMs]); // eslint-disable-line react-hooks/exhaustive-deps

  const cancelled = session.status === 'cancelled';

  const run = async (fn: () => Promise<void>, ok: string) => {
    setBusy(true);
    try {
      await fn();
      toast.success(ok);
    } catch (e) {
      toast.error((e as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const saveSession = () => {
    const next = new Date(when);
    if (Number.isNaN(next.getTime())) {
      toast.error('Adj meg érvényes dátumot és kezdési időt!');
      return;
    }
    const moved = when !== toLocalInputValue(session.startsAt);
    const before = formatSessionDate(session.startsAt);
    void run(async () => {
      await updateLiveSession(session.id, { title, description: desc, ...(moved ? { startsAt: next } : {}) });
      if (!moved || regs.length === 0) return;
      if (!window.confirm(`Az óra áthelyezve. Értesítsük e-mailben a ${regs.length} regisztrált diákot az új időpontról?`)) return;
      const n = await sendLiveNotice({
        kind: 'custom',
        sessionId: session.id,
        subject: `Új időpont: ${title}`,
        message: `Az óra időpontja megváltozott.\nEredeti időpont: ${before}\nÚj időpont: ${formatSessionDate(next)}`,
      });
      toast.success(`Értesítés elküldve ${n} diáknak.`);
    }, moved ? `Áthelyezve: ${formatSessionDate(next)}` : 'Alkalom mentve.');
  };

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (f.type !== 'application/pdf') {
      toast.error('Csak PDF tölthető fel.');
      return;
    }
    void run(() => uploadLiveMaterial(session.id, f), 'PDF feltöltve.');
  };

  const onTeacherFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    e.target.value = '';
    if (!f) return;
    if (f.type !== 'application/pdf') {
      toast.error('Csak PDF tölthető fel.');
      return;
    }
    void run(() => uploadTeacherMaterial(session.id, f), 'Tanári anyag feltöltve (csak te látod).');
  };

  const openTeacher = () => {
    void teacherMaterialUrl(session.id).then((u) => window.open(u, '_blank', 'noopener')).catch((e) => toast.error(e.message));
  };

  const openPdf = () => {
    if (!session.materialPath) return;
    void liveMaterialUrl(session.id).then((u) => window.open(u, '_blank', 'noopener')).catch((e) => toast.error(e.message));
  };

  return (
    <div className={`rounded-2xl border p-3 ${cancelled ? 'border-rose-300/60 bg-rose-50/50 dark:bg-rose-950/20' : 'border-slate-200 dark:border-slate-800'}`}>
      <div className="flex flex-wrap items-center gap-2">
        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${session.day === 'tue' ? 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300' : 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300'}`}>
          {LIVE_KIND_LABEL[session.kind]}
        </span>
        <span className="text-sm font-bold text-slate-800 dark:text-slate-100">{session.title}</span>
        {cancelled && <span className="text-[10px] font-black text-rose-600">ELMARAD</span>}
        <button
          type="button"
          onClick={() => setOpen(true)}
          title="Időpont módosítása"
          className="text-xs text-slate-500 hover:text-teal-700 dark:hover:text-teal-300 hover:underline flex items-center gap-1"
        >
          {formatSessionDate(session.startsAt)} <Pencil className="w-3 h-3" />
        </button>
        <div className="flex-1" />
        <span className="text-xs text-slate-500 flex items-center gap-1"><Users className="w-3.5 h-3.5" />{regs.length}</span>
        {session.materialPath ? (
          <Button size="sm" variant="ghost" onClick={openPdf} className="h-7 text-xs"><FileText className="w-3.5 h-3.5 mr-1 text-emerald-600" />PDF</Button>
        ) : (
          <span className="text-[10px] text-slate-400">nincs PDF</span>
        )}
        {teacherFile && (
          <Button size="sm" variant="ghost" onClick={openTeacher} className="h-7 text-xs" title={'Tanári anyag (csak admin): ' + teacherFile.fileName}>
            <KeyRound className="w-3.5 h-3.5 mr-1 text-violet-600" />Kulcs
          </Button>
        )}
        <Button size="sm" variant="ghost" onClick={() => setOpen((o) => !o)} className="h-7">
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </Button>
      </div>

      {open && (
        <div className="mt-3 space-y-3">
          <div className="grid sm:grid-cols-[1fr_auto] gap-2">
            <label className="text-xs font-bold text-slate-600 dark:text-slate-300 space-y-1">
              <span>Cím</span>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} />
            </label>
            <label className="text-xs font-bold text-slate-600 dark:text-slate-300 space-y-1">
              <span>Dátum és kezdés</span>
              <Input type="datetime-local" value={when} onChange={(e) => setWhen(e.target.value)} />
            </label>
          </div>
          <Textarea rows={2} value={desc} onChange={(e) => setDesc(e.target.value)} />
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              disabled={busy}
              onClick={saveSession}
              className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white"
            >
              <Save className="w-4 h-4 mr-1" />Mentés
            </Button>
            <input ref={fileRef} type="file" accept="application/pdf" className="hidden" onChange={onFile} />
            <Button size="sm" variant="outline" disabled={busy} onClick={() => fileRef.current?.click()} className="rounded-xl">
              <Upload className="w-4 h-4 mr-1" />{session.materialPath ? 'PDF cseréje' : 'PDF feltöltése'}
            </Button>
            <Button
              size="sm"
              variant="outline"
              disabled={busy}
              onClick={() => {
                if (cancelled) {
                  void run(() => updateLiveSession(session.id, { status: 'scheduled' }), 'Újra meghirdetve.');
                  return;
                }
                if (!window.confirm('Biztosan elmarad ez az óra?')) return;
                void run(async () => {
                  await updateLiveSession(session.id, { status: 'cancelled' });
                  if (regs.length === 0) return;
                  const msg = window.prompt(
                    `Értesítsük a ${regs.length} regisztrált diákot e-mailben? Írd be az üzenetet (pl. a pótlás időpontját), vagy hagyd üresen az alapszöveghez. Mégse = nincs levél.`,
                    '',
                  );
                  if (msg === null) return;
                  const n = await sendLiveNotice({ kind: 'cancelled', sessionId: session.id, message: msg });
                  toast.success(`Értesítés elküldve ${n} diáknak.`);
                }, 'Elmaradónak jelölve.');
              }}
              className="rounded-xl"
            >
              {cancelled ? 'Mégis megtartom' : 'Elmarad'}
            </Button>
            {session.materialPath && regs.length > 0 && (
              <Button
                size="sm"
                variant="outline"
                disabled={busy}
                onClick={() => {
                  if (!window.confirm(`Elküldjük a PDF-et e-mailben a ${regs.length} regisztrált diáknak?`)) return;
                  void run(async () => {
                    const n = await sendLiveNotice({ kind: 'material', sessionId: session.id });
                    toast.success(`PDF elküldve ${n} diáknak.`);
                  }, 'Kész.');
                }}
                className="rounded-xl"
              >
                <Mail className="w-4 h-4 mr-1" />PDF kiküldése
              </Button>
            )}
            {regs.length > 0 && (
              <Button
                size="sm"
                variant="outline"
                disabled={busy}
                onClick={() => {
                  const msg = window.prompt(`Üzenet az óra ${regs.length} regisztrált diákjának:`, '');
                  if (!msg?.trim()) return;
                  void run(async () => {
                    const n = await sendLiveNotice({ kind: 'custom', sessionId: session.id, subject: `Üzenet: ${session.title}`, message: msg });
                    toast.success(`Elküldve ${n} diáknak.`);
                  }, 'Kész.');
                }}
                className="rounded-xl"
              >
                <Mail className="w-4 h-4 mr-1" />Üzenet
              </Button>
            )}
          </div>
          <p className="text-[11px] text-slate-400">
            Automatikus emlékeztető: 24 órával előtte (a PDF-fel, ha addig feltöltöd) és 1 órával előtte.
          </p>
          <div className="rounded-xl border border-violet-200 dark:border-violet-900/60 bg-violet-50/60 dark:bg-violet-950/20 p-2.5 flex flex-wrap items-center gap-2">
            <KeyRound className="w-4 h-4 text-violet-600" />
            <div className="text-xs">
              <div className="font-bold text-violet-800 dark:text-violet-300">Tanári anyag (csak admin)</div>
              <div className="text-slate-500">
                {teacherFile ? `${teacherFile.fileName} · ${Math.round(teacherFile.size / 1024)} KB` : 'pl. megoldókulcs – a diákok nem látják, és levélben sem megy ki'}
              </div>
            </div>
            <div className="flex-1" />
            <input ref={teacherRef} type="file" accept="application/pdf" className="hidden" onChange={onTeacherFile} />
            {teacherFile && (
              <Button size="sm" variant="outline" disabled={busy} onClick={openTeacher} className="rounded-xl h-8">
                <FileText className="w-4 h-4 mr-1" />Megnyitás
              </Button>
            )}
            <Button size="sm" variant="outline" disabled={busy} onClick={() => teacherRef.current?.click()} className="rounded-xl h-8">
              <Upload className="w-4 h-4 mr-1" />{teacherFile ? 'Csere' : 'Feltöltés'}
            </Button>
            {teacherFile && (
              <Button
                size="sm"
                variant="ghost"
                disabled={busy}
                onClick={() => {
                  if (!window.confirm('Törlöd a tanári anyagot ennél az óránál?')) return;
                  void run(() => deleteTeacherMaterial(session.id), 'Tanári anyag törölve.');
                }}
                className="rounded-xl h-8 text-rose-600"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            )}
          </div>
          <div>
            <div className="text-xs font-bold text-slate-500 mb-1">Résztvevők ({regs.length})</div>
            {regs.length === 0 ? (
              <p className="text-xs text-slate-400">Még senki.</p>
            ) : (
              <ul className="text-xs text-slate-700 dark:text-slate-300 space-y-0.5">
                {regs
                  .slice()
                  .sort((a, b) => a.name.localeCompare(b.name, 'hu'))
                  .map((r) => (
                    <li key={r.id} className="flex flex-wrap items-center gap-2 py-0.5">
                      <span className="flex-1 min-w-[12rem]">{r.name || '(név nélkül)'} – {r.email}{r.source ? ` · ${r.source}` : ''}</span>
                      <select
                        className="text-[11px] rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent px-1 py-0.5"
                        value=""
                        disabled={busy}
                        onChange={(e) => {
                          const target = allSessions.find((t) => t.id === e.target.value);
                          if (!target || !window.confirm(`${r.name || r.email} áthelyezése: ${target.title} (${formatSessionDate(target.startsAt)})?`)) return;
                          void run(() => moveRegistration(r, target.id), 'Áthelyezve.');
                        }}
                      >
                        <option value="">Áthelyezés…</option>
                        {moveTargets(r).map((t) => (
                          <option key={t.id} value={t.id}>{formatSessionDate(t.startsAt)} – {t.title}</option>
                        ))}
                      </select>
                      <button
                        className="text-[11px] text-rose-600 hover:underline"
                        disabled={busy}
                        onClick={() => {
                          if (!window.confirm(`Törlöd ${r.name || r.email} regisztrációját erről az óráról? A pénzt a Stripe felületén külön kell visszautalni.`)) return;
                          void run(() => removeRegistration(r), 'Regisztráció törölve.');
                        }}
                      >
                        Törlés
                      </button>
                    </li>
                  ))}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
