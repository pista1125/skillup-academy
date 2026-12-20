// A firestore.rules tesztjei. Futtatás (Java 11+ kell):
//   cd tests/firestore-rules && npm install && npm test
import { readFileSync } from 'node:fs';
import { test, before, after, beforeEach } from 'node:test';
import {
  initializeTestEnvironment,
  assertSucceeds,
  assertFails,
} from '@firebase/rules-unit-testing';
import { doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, addDoc, collection, query, where, Timestamp } from 'firebase/firestore';

const ADMIN = { email: 'pista1125@gmail.com', email_verified: true };
const FUTURE = Timestamp.fromDate(new Date(Date.now() + 1000 * 60 * 60 * 24 * 200));
const PAST = Timestamp.fromDate(new Date(Date.now() - 1000 * 60 * 60 * 24));

let env;

before(async () => {
  env = await initializeTestEnvironment({
    projectId: 'demo-diakzona',
    firestore: {
      rules: readFileSync(new URL('../../firestore.rules', import.meta.url), 'utf8'),
      host: '127.0.0.1',
      port: 8085,
    },
  });
});

after(async () => {
  await env?.cleanup();
});

beforeEach(async () => {
  await env.clearFirestore();
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'profiles/student1'), { id: 'student1', role: 'student', teacher_status: 'none', full_name: 'Diák Egy', user_code: '111111' });
    await setDoc(doc(db, 'profiles/student2'), { id: 'student2', role: 'student', full_name: 'Diák Kettő' });
    await setDoc(doc(db, 'profiles/teacherOk'), { id: 'teacherOk', role: 'teacher', teacher_status: 'approved', teacher_approved_until: FUTURE });
    await setDoc(doc(db, 'profiles/teacherExpired'), { id: 'teacherExpired', role: 'teacher', teacher_status: 'approved', teacher_approved_until: PAST });
    await setDoc(doc(db, 'profiles/teacherLegacy'), { id: 'teacherLegacy', role: 'teacher', teacher_status: 'approved' });
    await setDoc(doc(db, 'profiles/pending1'), { id: 'pending1', role: 'student', teacher_status: 'pending' });
    await setDoc(doc(db, 'teacher_classes/class1'), { teacherId: 'teacherOk', name: '6.a', students: [{ userId: 'student1', name: 'Diák Egy' }] });
    await setDoc(doc(db, 'subscriptions/student1_6'), { uid: 'student1', grade: 6, status: 'active' });
    await setDoc(doc(db, 'teacherGrants/student1'), { studentUid: 'student1', teacherId: 'teacherOk', grade: 6 });
    await setDoc(doc(db, 'stripeCustomers/student1'), { stripeCustomerId: 'cus_1', trialUsed: true });
    await setDoc(doc(db, 'config/app'), { paywallEnabled: false });
    await setDoc(doc(db, 'tutoring_bookings/b1'), { date: '2026-12-01', timeSlot: '14:00 - 14:45', studentEmail: 'x@y.hu' });
    await setDoc(doc(db, 'quiz_progress/student1__q1'), { userId: 'student1', quizId: 'q1', bestScore: 3 });
    await setDoc(doc(db, 'competency_test_submissions/s1'), { userId: 'student1', status: 'in_progress' });
    await setDoc(doc(db, 'snake_leaderboard/e1'), { userId: null, score: 10 });
  });
});

const as = (uid, token = {}) => env.authenticatedContext(uid, token).firestore();
const guest = () => env.unauthenticatedContext().firestore();
const admin = () => as('adminUid', ADMIN);

// ---------- Profilok ----------

test('profil: vendég nem olvashat profilt', async () => {
  await assertFails(getDoc(doc(guest(), 'profiles/student1')));
});

test('profil: belépett felhasználó olvashat profilt (kódkeresés)', async () => {
  await assertSucceeds(getDoc(doc(as('student2'), 'profiles/student1')));
});

test('profil: saját diákprofil létrehozása engedélyezett', async () => {
  await assertSucceeds(setDoc(doc(as('newUser'), 'profiles/newUser'), { id: 'newUser', role: 'student', user_code: '222222' }));
});

test('profil: regisztráció tanári kérelemmel (pending) engedélyezett', async () => {
  await assertSucceeds(setDoc(doc(as('newUser'), 'profiles/newUser'), { id: 'newUser', role: 'student', teacher_status: 'pending' }));
});

test('profil: nem hozhat létre magának tanári szerepkört', async () => {
  await assertFails(setDoc(doc(as('newUser'), 'profiles/newUser'), { id: 'newUser', role: 'teacher' }));
});

test('profil: nem hozhat létre magának jóváhagyott státuszt', async () => {
  await assertFails(setDoc(doc(as('newUser'), 'profiles/newUser'), { id: 'newUser', role: 'student', teacher_status: 'approved' }));
});

test('profil: más nevében nem hozhat létre profilt', async () => {
  await assertFails(setDoc(doc(as('newUser'), 'profiles/other'), { id: 'other', role: 'student' }));
});

test('profil: saját név módosítása engedélyezett', async () => {
  await assertSucceeds(updateDoc(doc(as('student1'), 'profiles/student1'), { full_name: 'Új Név', avatar_url: '🦊' }));
});

test('profil: más profilját nem módosíthatja', async () => {
  await assertFails(updateDoc(doc(as('student2'), 'profiles/student1'), { full_name: 'Feltört' }));
});

test('profil: nem hagyhatja jóvá saját magát', async () => {
  await assertFails(updateDoc(doc(as('student1'), 'profiles/student1'), { teacher_status: 'approved' }));
});

test('profil: nem állíthatja magát tanárra jóváhagyás nélkül', async () => {
  await assertFails(updateDoc(doc(as('student1'), 'profiles/student1'), { role: 'teacher' }));
});

test('profil: nem írhatja át a lejárati dátumot', async () => {
  await assertFails(updateDoc(doc(as('teacherExpired'), 'profiles/teacherExpired'), { teacher_approved_until: FUTURE }));
});

test('profil: tanári kérelem beadása és visszavonása', async () => {
  const db = as('student1');
  await assertSucceeds(updateDoc(doc(db, 'profiles/student1'), { teacher_status: 'pending', school_name: 'Iskola' }));
  await assertSucceeds(updateDoc(doc(db, 'profiles/student1'), { teacher_status: 'none' }));
});

test('profil: elutasított kérelem nem állítható vissza none-ra (csak újra pending)', async () => {
  await env.withSecurityRulesDisabled((ctx) => updateDoc(doc(ctx.firestore(), 'profiles/student1'), { teacher_status: 'rejected' }));
  await assertFails(updateDoc(doc(as('student1'), 'profiles/student1'), { teacher_status: 'none' }));
  await assertSucceeds(updateDoc(doc(as('student1'), 'profiles/student1'), { teacher_status: 'pending' }));
});

test('profil: érvényes tanár beállíthatja a tanári szerepkört', async () => {
  await env.withSecurityRulesDisabled((ctx) => updateDoc(doc(ctx.firestore(), 'profiles/teacherOk'), { role: 'student' }));
  await assertSucceeds(updateDoc(doc(as('teacherOk'), 'profiles/teacherOk'), { role: 'teacher' }));
});

test('profil: érvényes tanár nem kérhet új kérelmet (nem írhatja felül pendingre)', async () => {
  await assertFails(updateDoc(doc(as('teacherOk'), 'profiles/teacherOk'), { teacher_status: 'pending' }));
});

test('profil: lejárt (aug. 31.) tanár újra kérheti a jogosultságot', async () => {
  await assertSucceeds(updateDoc(doc(as('teacherExpired'), 'profiles/teacherExpired'), { teacher_status: 'pending' }));
});

test('profil: lejárt tanár nem állíthatja magát tanárra', async () => {
  await env.withSecurityRulesDisabled((ctx) => updateDoc(doc(ctx.firestore(), 'profiles/teacherExpired'), { role: 'student' }));
  await assertFails(updateDoc(doc(as('teacherExpired'), 'profiles/teacherExpired'), { role: 'teacher' }));
});

test('profil: user_code egyszer beállítható, utána nem változtatható', async () => {
  await assertSucceeds(updateDoc(doc(as('student2'), 'profiles/student2'), { user_code: '333333' }));
  await assertFails(updateDoc(doc(as('student1'), 'profiles/student1'), { user_code: '999999' }));
});

test('profil: admin jóváhagyhat tanárt', async () => {
  await assertSucceeds(updateDoc(doc(admin(), 'profiles/pending1'), { role: 'teacher', teacher_status: 'approved', teacher_approved_until: FUTURE }));
});

test('profil: nem megerősített admin e-mail nem admin', async () => {
  const fake = as('fakeAdmin', { email: 'pista1125@gmail.com', email_verified: false });
  await assertFails(updateDoc(doc(fake, 'profiles/pending1'), { teacher_status: 'approved' }));
});

// ---------- Tanári osztályok ----------

test('osztály: érvényes tanár létrehozhat osztályt', async () => {
  await assertSucceeds(addDoc(collection(as('teacherOk'), 'teacher_classes'), { teacherId: 'teacherOk', name: '7.b', students: [] }));
});

test('osztály: legacy (dátum nélküli) jóváhagyott tanár létrehozhat osztályt', async () => {
  await assertSucceeds(addDoc(collection(as('teacherLegacy'), 'teacher_classes'), { teacherId: 'teacherLegacy', name: '5.a', students: [] }));
});

test('osztály: diák és lejárt tanár nem hozhat létre osztályt', async () => {
  await assertFails(addDoc(collection(as('student1'), 'teacher_classes'), { teacherId: 'student1', name: 'x', students: [] }));
  await assertFails(addDoc(collection(as('teacherExpired'), 'teacher_classes'), { teacherId: 'teacherExpired', name: 'x', students: [] }));
});

test('osztály: más nevében nem hozható létre osztály', async () => {
  await assertFails(addDoc(collection(as('teacherOk'), 'teacher_classes'), { teacherId: 'teacherLegacy', name: 'x', students: [] }));
});

test('osztály: tulajdonos módosíthatja, de a teacherId nem változhat', async () => {
  const db = as('teacherOk');
  await assertSucceeds(updateDoc(doc(db, 'teacher_classes/class1'), { name: '6.b' }));
  await assertFails(updateDoc(doc(db, 'teacher_classes/class1'), { teacherId: 'teacherLegacy' }));
});

test('osztály: diák nem írhat a tanár osztályába', async () => {
  await assertFails(updateDoc(doc(as('student1'), 'teacher_classes/class1'), { students: [{ userId: 'student1', name: 'Hack' }] }));
  await assertFails(deleteDoc(doc(as('student1'), 'teacher_classes/class1')));
});

// ---------- Előfizetés, licenc, beállítások ----------

test('előfizetés: saját olvasható, másé nem', async () => {
  await assertSucceeds(getDoc(doc(as('student1'), 'subscriptions/student1_6')));
  await assertFails(getDoc(doc(as('student2'), 'subscriptions/student1_6')));
});

test('előfizetés: kliens nem írhatja (saját magának sem)', async () => {
  await assertFails(setDoc(doc(as('student2'), 'subscriptions/student2_6'), { uid: 'student2', grade: 6, status: 'active' }));
  await assertFails(updateDoc(doc(as('student1'), 'subscriptions/student1_6'), { status: 'active' }));
  await assertFails(setDoc(doc(admin(), 'subscriptions/x_1'), { uid: 'x', grade: 1, status: 'active' }));
});

test('stripeCustomers: saját olvasható, írni senki nem tud', async () => {
  await assertSucceeds(getDoc(doc(as('student1'), 'stripeCustomers/student1')));
  await assertFails(getDoc(doc(as('student2'), 'stripeCustomers/student1')));
  await assertFails(updateDoc(doc(as('student1'), 'stripeCustomers/student1'), { trialUsed: false }));
});

test('tanári licenc: a diák és a kiadó tanár olvassa, más nem; írni senki', async () => {
  await assertSucceeds(getDoc(doc(as('student1'), 'teacherGrants/student1')));
  await assertSucceeds(getDoc(doc(as('teacherOk'), 'teacherGrants/student1')));
  await assertFails(getDoc(doc(as('student2'), 'teacherGrants/student1')));
  await assertFails(setDoc(doc(as('teacherOk'), 'teacherGrants/student2'), { studentUid: 'student2', teacherId: 'teacherOk', grade: 5 }));
  await assertFails(setDoc(doc(as('student2'), 'teacherGrants/student2'), { studentUid: 'student2', teacherId: 'teacherOk', grade: 5 }));
});

test('config: vendég olvashatja, csak admin írja', async () => {
  await assertSucceeds(getDoc(doc(guest(), 'config/app')));
  await assertFails(setDoc(doc(as('student1'), 'config/app'), { paywallEnabled: false }));
  await assertSucceeds(setDoc(doc(admin(), 'config/app'), { paywallEnabled: true }));
});

// ---------- Korrepetálás, mail ----------

test('foglalások: csak admin olvashatja, kliens nem írhatja', async () => {
  await assertFails(getDoc(doc(guest(), 'tutoring_bookings/b1')));
  await assertFails(getDoc(doc(as('student1'), 'tutoring_bookings/b1')));
  await assertSucceeds(getDoc(doc(admin(), 'tutoring_bookings/b1')));
  await assertFails(addDoc(collection(as('student1'), 'tutoring_bookings'), { date: '2026-12-01', timeSlot: '15:00 - 15:45' }));
});

test('mail: kliens nem küldhet levelet', async () => {
  await assertFails(addDoc(collection(guest(), 'mail'), { to: 'a@b.hu', message: {} }));
  await assertFails(addDoc(collection(as('student1'), 'mail'), { to: 'a@b.hu', message: {} }));
});

// ---------- Haladás, kompetencia ----------

test('quiz_progress: saját haladás írható, másé nem', async () => {
  await assertSucceeds(setDoc(doc(as('student1'), 'quiz_progress/student1__q2'), { userId: 'student1', quizId: 'q2' }));
  await assertSucceeds(setDoc(doc(as('student1'), 'quiz_progress/student1__q1'), { userId: 'student1', quizId: 'q1', bestScore: 5 }, { merge: true }));
  await assertFails(setDoc(doc(as('student2'), 'quiz_progress/student1__q3'), { userId: 'student1', quizId: 'q3' }));
  await assertFails(setDoc(doc(as('student2'), 'quiz_progress/student2__q4'), { userId: 'student1', quizId: 'q4' }));
  await assertFails(updateDoc(doc(as('student2'), 'quiz_progress/student1__q1'), { bestScore: 0 }));
  await assertFails(getDoc(doc(guest(), 'quiz_progress/student1__q1')));
});

test('kompetencia: saját beküldés, tanár törölhet', async () => {
  await assertSucceeds(addDoc(collection(as('student2'), 'competency_test_submissions'), { userId: 'student2', status: 'in_progress' }));
  await assertFails(addDoc(collection(as('student2'), 'competency_test_submissions'), { userId: 'student1', status: 'completed' }));
  await assertSucceeds(updateDoc(doc(as('student1'), 'competency_test_submissions/s1'), { status: 'completed' }));
  await assertFails(updateDoc(doc(as('student2'), 'competency_test_submissions/s1'), { status: 'completed' }));
  await assertSucceeds(deleteDoc(doc(as('teacherOk'), 'competency_test_submissions/s1')));
});

// ---------- Ranglisták ----------

test('ranglista: vendég beküldhet userId nélkül, de más nevében nem', async () => {
  await assertSucceeds(addDoc(collection(guest(), 'snake_leaderboard'), { userId: null, studentName: 'Vendég', score: 5 }));
  await assertSucceeds(addDoc(collection(guest(), 'matcher_leaderboard'), { studentName: 'Vendég', time: 30 }));
  await assertFails(addDoc(collection(guest(), 'sorter_leaderboard'), { userId: 'student1', studentName: 'Hamis', time: 1 }));
  await assertSucceeds(addDoc(collection(as('student1'), 'sorter_leaderboard'), { userId: 'student1', studentName: 'Diák Egy', time: 20 }));
  await assertSucceeds(getDoc(doc(guest(), 'snake_leaderboard/e1')));
  await assertFails(updateDoc(doc(as('student1'), 'snake_leaderboard/e1'), { score: 9999 }));
});

// ---------- Játékok, eszközök, alapértelmezett tiltás ----------

test('játékok/eszközök: belépve igen, vendégként nem', async () => {
  await assertSucceeds(addDoc(collection(as('student1'), 'chess_matches'), { p1: 'student1' }));
  await assertFails(addDoc(collection(guest(), 'chess_matches'), { p1: 'x' }));
  await assertSucceeds(addDoc(collection(as('student1'), 'feedback_survey_responses'), { a: 1 }));
  await assertFails(getDoc(doc(guest(), 'feedback_sessions/x')));
});

// ---------- Villámszámolás ----------

const SM_SESSION = { hostId: 'teacherOk', hostName: 'Tanár', classId: 'class1', className: '6.a', code: '123456', typeIds: ['g3-mult'], durationSec: 60, seed: 1, round: 1, status: 'lobby', startedAtMs: null, createdAtMs: 1, rounds: [] };
const smPlayer = (uid, extra = {}) => ({ name: 'Játékos', uid, guest: uid === null, score: 0, answered: 0, correct: 0, avgMs: 0, finished: false, round: 1, joinedAtMs: 1, updatedAtMs: 1, ...extra });
const GUEST_ID = 'guest_abcdefghijkl1234';

async function seedSpeedMath() {
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'speedmath_sessions/s1'), SM_SESSION);
    await setDoc(doc(db, 'speedmath_sessions/s1/players/student1'), smPlayer('student1'));
    await setDoc(doc(db, `speedmath_sessions/s1/players/${GUEST_ID}`), smPlayer(null));
    await setDoc(doc(db, 'speedmath_invites/i1'), { sessionId: 's1', profile_id: 'student1', hostId: 'teacherOk', hostName: 'T', className: '6.a', code: '123456', status: 'pending', createdAtMs: 1 });
  });
}

test('villámszámolás: csak jóváhagyott tanár indíthat játékot', async () => {
  await assertSucceeds(setDoc(doc(as('teacherOk'), 'speedmath_sessions/new'), SM_SESSION));
  await assertFails(setDoc(doc(as('student1'), 'speedmath_sessions/new2'), { ...SM_SESSION, hostId: 'student1' }));
  await assertFails(setDoc(doc(as('teacherExpired'), 'speedmath_sessions/new3'), { ...SM_SESSION, hostId: 'teacherExpired' }));
});

test('villámszámolás: a session nyilvános, de csak a gazdája módosítja', async () => {
  await seedSpeedMath();
  await assertSucceeds(getDoc(doc(guest(), 'speedmath_sessions/s1')));
  await assertSucceeds(updateDoc(doc(as('teacherOk'), 'speedmath_sessions/s1'), { status: 'running' }));
  await assertFails(updateDoc(doc(as('student1'), 'speedmath_sessions/s1'), { status: 'closed' }));
  await assertFails(updateDoc(doc(guest(), 'speedmath_sessions/s1'), { status: 'closed' }));
});

test('villámszámolás: vendég „guest_” azonosítóval csatlakozhat, más nevében nem', async () => {
  await seedSpeedMath();
  await assertSucceeds(setDoc(doc(guest(), 'speedmath_sessions/s1/players/guest_zzzzzzzzzzzz9999'), smPlayer(null, { name: 'Vendég Vili' })));
  await assertFails(setDoc(doc(guest(), 'speedmath_sessions/s1/players/student2'), smPlayer('student2')));
  await assertFails(setDoc(doc(guest(), 'speedmath_sessions/s1/players/guest_x'), smPlayer(null)));
  await assertFails(setDoc(doc(guest(), 'speedmath_sessions/nincs/players/guest_zzzzzzzzzzzz9999'), smPlayer(null)));
  await assertSucceeds(updateDoc(doc(guest(), `speedmath_sessions/s1/players/${GUEST_ID}`), { score: 3, answered: 4 }));
  await assertFails(updateDoc(doc(guest(), `speedmath_sessions/s1/players/${GUEST_ID}`), { uid: 'student1', guest: false }));
});

test('villámszámolás: diák a saját uid-jével csatlakozik, a pontszám nem lehet hamis', async () => {
  await seedSpeedMath();
  await assertSucceeds(setDoc(doc(as('student2'), 'speedmath_sessions/s1/players/student2'), smPlayer('student2')));
  await assertFails(setDoc(doc(as('student2'), 'speedmath_sessions/s1/players/student1x'), smPlayer('student1x')));
  await assertSucceeds(updateDoc(doc(as('student1'), 'speedmath_sessions/s1/players/student1'), { score: 10, answered: 12 }));
  await assertFails(updateDoc(doc(as('student1'), 'speedmath_sessions/s1/players/student1'), { score: 11, answered: 5 }));
  // sorozat-bónusz: a pont kicsit több lehet a helyes válaszoknál
  await assertSucceeds(updateDoc(doc(as('student1'), 'speedmath_sessions/s1/players/student1'), { score: 12, answered: 10, correct: 10 }));
  await assertFails(updateDoc(doc(as('student2'), 'speedmath_sessions/s1/players/student1'), { score: 99, answered: 99 }));
  await assertFails(updateDoc(doc(as('student1'), 'speedmath_sessions/s1/players/student1'), { hacked: true }));
});

test('villámszámolás: a tanár nullázhat és kizárhat játékost', async () => {
  await seedSpeedMath();
  await assertSucceeds(updateDoc(doc(as('teacherOk'), 'speedmath_sessions/s1/players/student1'), { score: 0, answered: 0, round: 2 }));
  await assertSucceeds(deleteDoc(doc(as('teacherOk'), `speedmath_sessions/s1/players/${GUEST_ID}`)));
  await assertFails(deleteDoc(doc(as('student2'), 'speedmath_sessions/s1/players/student1')));
});

test('villámszámolás: meghívó – a tanár küldi, a diák csak az állapotát írja', async () => {
  await seedSpeedMath();
  const inv = { sessionId: 's1', profile_id: 'student2', hostId: 'teacherOk', hostName: 'T', className: '6.a', code: '123456', status: 'pending', createdAtMs: 1 };
  await assertSucceeds(addDoc(collection(as('teacherOk'), 'speedmath_invites'), inv));
  await assertFails(addDoc(collection(as('student1'), 'speedmath_invites'), { ...inv, hostId: 'student1' }));
  await assertSucceeds(getDoc(doc(as('student1'), 'speedmath_invites/i1')));
  await assertFails(getDoc(doc(as('student2'), 'speedmath_invites/i1')));
  await assertSucceeds(updateDoc(doc(as('student1'), 'speedmath_invites/i1'), { status: 'accepted' }));
  await assertFails(updateDoc(doc(as('student1'), 'speedmath_invites/i1'), { sessionId: 'masik' }));
});

test('villámszámolás: párbajt diák is indíthat, osztályjátékot nem', async () => {
  await assertSucceeds(setDoc(doc(as('student1'), 'speedmath_sessions/duel1'), { ...SM_SESSION, kind: 'duel', hostId: 'student1', classId: null }));
  await assertFails(setDoc(doc(as('student1'), 'speedmath_sessions/cls1'), { ...SM_SESSION, kind: 'class', hostId: 'student1' }));
  await assertFails(setDoc(doc(as('student2'), 'speedmath_sessions/duel2'), { ...SM_SESSION, kind: 'duel', hostId: 'student1' }));
});

test('villámszámolás: csapatot csak a gazda oszthat, a játékos nem válthat', async () => {
  await seedSpeedMath();
  await assertSucceeds(updateDoc(doc(as('teacherOk'), 'speedmath_sessions/s1/players/student1'), { team: 1 }));
  await assertFails(updateDoc(doc(as('student1'), 'speedmath_sessions/s1/players/student1'), { team: 0 }));
  await assertSucceeds(updateDoc(doc(as('student1'), 'speedmath_sessions/s1/players/student1'), { score: 2, answered: 2 }));
  await assertFails(updateDoc(doc(as('teacherOk'), 'speedmath_sessions/s1/players/student1'), { team: 7 }));
  await assertFails(setDoc(doc(as('student2'), 'speedmath_sessions/s1/players/student2'), smPlayer('student2', { team: 0 })));
});

test('villámszámolás: napi kihívás – csak saját, csak egyszer, csak belépve', async () => {
  const e = { name: 'Diák E.', score: 20, answered: 22, correct: 20, avgMs: 1800, createdAtMs: 1 };
  await assertSucceeds(setDoc(doc(as('student1'), 'speedmath_daily/2026-12-01_g5/entries/student1'), e));
  await assertFails(setDoc(doc(as('student1'), 'speedmath_daily/2026-12-01_g5/entries/student1'), { ...e, score: 21 }));
  await assertFails(setDoc(doc(as('student2'), 'speedmath_daily/2026-12-01_g5/entries/student1'), e));
  await assertFails(setDoc(doc(as('student2'), 'speedmath_daily/rossz-azonosito/entries/student2'), e));
  await assertFails(setDoc(doc(as('student2'), 'speedmath_daily/2026-12-01_g5/entries/student2'), { ...e, score: 30 }));
  await assertSucceeds(getDoc(doc(as('student2'), 'speedmath_daily/2026-12-01_g5/entries/student1')));
  await assertFails(getDoc(doc(guest(), 'speedmath_daily/2026-12-01_g5/entries/student1')));
});

test('új játékok: a játékos-dokumentum game mezője és a nagyobb pontszám-korlát', async () => {
  await seedSpeedMath();
  // villámszámolás: legfeljebb a megválaszolt feladatok kétszerese
  await assertFails(setDoc(doc(as('student2'), 'speedmath_sessions/s1/players/student2'), smPlayer('student2', { score: 50, answered: 5 })));
  // számkirakó: egy feladat legfeljebb 20 pont
  await assertSucceeds(setDoc(doc(as('student2'), 'speedmath_sessions/s1/players/student2'), smPlayer('student2', { game: 'kirako', score: 50, answered: 5 })));
  await assertFails(updateDoc(doc(as('student2'), 'speedmath_sessions/s1/players/student2'), { score: 200, answered: 5 }));
  // a játék fajtája utólag nem írható át
  await assertFails(updateDoc(doc(as('student2'), 'speedmath_sessions/s1/players/student2'), { game: 'villam' }));
  await assertFails(setDoc(doc(as('student1'), 'speedmath_sessions/s1/players/student1'), smPlayer('student1', { game: 'ismeretlen', score: 50, answered: 5 })));
  // közös tippelés: tipp 0–1 között, feladat-sorszámmal
  await assertSucceeds(updateDoc(doc(as('student2'), 'speedmath_sessions/s1/players/student2'), { tip: 0.42, tipStep: 3 }));
  await assertFails(updateDoc(doc(as('student2'), 'speedmath_sessions/s1/players/student2'), { tip: 'x' }));
});

test('új játékok: napi kihívás azonosítója és pontszáma', async () => {
  const e = { name: 'Diák E.', score: 60, answered: 5, correct: 4, avgMs: 2000, createdAtMs: 1 };
  await assertSucceeds(setDoc(doc(as('student1'), 'speedmath_daily/2026-12-03_kirako_g5/entries/student1'), e));
  await assertSucceeds(setDoc(doc(as('student1'), 'speedmath_daily/2026-12-03_kincs_g9/entries/student1'), e));
  await assertFails(setDoc(doc(as('student1'), 'speedmath_daily/2026-12-03_g5/entries/student1'), e)); // villámnál ennyi nem lehet
  await assertFails(setDoc(doc(as('student1'), 'speedmath_daily/2026-12-03_sakk_g5/entries/student1'), e));
  await assertFails(setDoc(doc(as('student2'), 'speedmath_daily/2026-12-03_szamegyenes_g5/entries/student2'), { ...e, score: 101 }));
});

test('villámszámolás: eredményt csak a saját nevére menthet, vendég nem', async () => {
  const res = { userId: 'student1', userName: 'Diák Egy', mode: 'solo', sessionId: null, classId: null, typeIds: ['g3-mult'], durationSec: 60, score: 12, answered: 14, correct: 12, avgMs: 2100, createdAtMs: 1, items: [], wrong: [] };
  await assertSucceeds(addDoc(collection(as('student1'), 'speedmath_results'), res));
  await assertFails(addDoc(collection(as('student2'), 'speedmath_results'), res));
  await assertFails(addDoc(collection(guest(), 'speedmath_results'), res));
});

// ---------- Barátok ----------

async function seedFriends() {
  await env.withSecurityRulesDisabled(async (ctx) => {
    const db = ctx.firestore();
    await setDoc(doc(db, 'friends/req1'), { user_id: 'student1', friend_id: 'student2', status: 'pending', created_at: 'x' });
    await setDoc(doc(db, 'friends/acc1'), { user_id: 'student1', friend_id: 'teacherOk', status: 'accepted', created_at: 'x' });
  });
}

test('barátok: kérést csak a saját nevében, pending állapottal lehet küldeni', async () => {
  const ok = { user_id: 'student1', friend_id: 'student2', status: 'pending', created_at: 'x' };
  await assertSucceeds(addDoc(collection(as('student1'), 'friends'), ok));
  await assertFails(addDoc(collection(as('student2'), 'friends'), ok));
  await assertFails(addDoc(collection(as('student1'), 'friends'), { ...ok, status: 'accepted' }));
  await assertFails(addDoc(collection(as('student1'), 'friends'), { ...ok, friend_id: 'student1' }));
  await assertFails(addDoc(collection(as('student1'), 'friends'), { ...ok, extra: 1 }));
  await assertFails(addDoc(collection(guest(), 'friends'), ok));
});

test('barátok: csak az érintettek olvashatják; a lekérdezés saját azonosítóra szűrve megy', async () => {
  await seedFriends();
  await assertSucceeds(getDoc(doc(as('student1'), 'friends/req1')));
  await assertSucceeds(getDoc(doc(as('student2'), 'friends/req1')));
  await assertFails(getDoc(doc(as('teacherOk'), 'friends/req1')));
  await assertSucceeds(getDocs(query(collection(as('student2'), 'friends'), where('friend_id', '==', 'student2'))));
  await assertFails(getDocs(collection(as('student2'), 'friends')));
  await assertSucceeds(getDoc(doc(admin(), 'friends/req1')));
});

test('barátok: elfogadni csak a címzett tudja', async () => {
  await seedFriends();
  await assertFails(updateDoc(doc(as('student1'), 'friends/req1'), { status: 'accepted' }));
  await assertFails(updateDoc(doc(as('teacherOk'), 'friends/req1'), { status: 'accepted' }));
  await assertFails(updateDoc(doc(as('student2'), 'friends/req1'), { status: 'accepted', user_id: 'student2' }));
  await assertSucceeds(updateDoc(doc(as('student2'), 'friends/req1'), { status: 'accepted' }));
});

test('barátok: törölni (elutasítás/visszavonás/barát törlése) csak az érintettek tudnak', async () => {
  await seedFriends();
  await assertFails(deleteDoc(doc(as('student2'), 'friends/acc1')));
  await assertSucceeds(deleteDoc(doc(as('teacherOk'), 'friends/acc1')));
  await assertSucceeds(deleteDoc(doc(as('student2'), 'friends/req1')));
});

test('saját diáknevek: csak az adott tanár olvassa, és csak jóváhagyott tanár írja', async () => {
  const names = (uid) => ({ teacherId: uid, names: { student1: 'Kovács Anna' }, updatedAt: '2026-12-20' });
  await assertSucceeds(setDoc(doc(as('teacherOk'), 'teacher_student_names/teacherOk'), names('teacherOk'), { merge: true }));
  await assertSucceeds(setDoc(doc(admin(), 'teacher_student_names/adminUid'), names('adminUid'), { merge: true }));
  await assertSucceeds(getDoc(doc(as('teacherOk'), 'teacher_student_names/teacherOk')));
  for (const db of [as('student1'), as('teacherLegacy'), admin(), guest()]) {
    await assertFails(getDoc(doc(db, 'teacher_student_names/teacherOk')));
  }
  await assertFails(setDoc(doc(as('teacherLegacy'), 'teacher_student_names/teacherOk'), names('teacherOk')));
  await assertFails(setDoc(doc(as('student1'), 'teacher_student_names/student1'), names('student1')));
  await assertFails(setDoc(doc(as('teacherExpired'), 'teacher_student_names/teacherExpired'), names('teacherExpired')));
  await assertFails(setDoc(doc(as('teacherOk'), 'teacher_student_names/teacherOk'), { ...names('teacherOk'), extra: 1 }));
});

test('ismeretlen gyűjtemény: alapból tiltott', async () => {
  await assertFails(setDoc(doc(as('student1'), 'valami_uj/x'), { a: 1 }));
  await assertFails(getDoc(doc(as('student1'), 'valami_uj/x')));
});
