import assert from "node:assert/strict";
import test from "node:test";
import { causeGuides, getCauseGuideForLocation, getStretchMediaForStretch, getStretchesForLocation, locationsList } from "../lib/pain-tracker-data.ts";

test("location options retain the nine supported pain areas", () => {
  assert.deepEqual(locationsList, ["Shoulder", "Shoulder Rotator", "Neck", "Lower Back", "Back", "Hip", "Knee", "Ankle", "Wrist"]);
});

test("stretch lookup returns an empty list for an unknown area", () => {
  assert.deepEqual(getStretchesForLocation("Elbow"), []);
});

test("sleeper stretch media stays attached only to the sleeper stretch", () => {
  assert.match(getStretchMediaForStretch("Sleeper stretch - Hold for 30 seconds each side")?.src ?? "", /Sleeper_Stretch_Sleeper_Stretch\.gif$/);
  assert.equal(getStretchMediaForStretch("Reverse shoulder shrug - Hold 10 seconds, repeat 10x"), null);
});

test("cross-body shoulder media is attached to the cross-body recommendation", () => {
  const media = getStretchMediaForStretch("Cross-body shoulder stretch - Pull arm across chest");
  assert.match(media?.src ?? "", /i\.ytimg\.com\/vi\/Pg0JvLSfWwM\/maxresdefault\.jpg$/);
  assert.match(media?.alt ?? "", /cross-body shoulder stretch/i);
});

test("doorway pectoral media is attached to the doorway recommendation", () => {
  const media = getStretchMediaForStretch("Doorway pectoral stretch - Lean forward gently");
  assert.match(media?.src ?? "", /digitaldentistrynm\.com\/.*doorway-stretches\.jpg$/);
  assert.match(media?.alt ?? "", /doorway pectoral stretch/i);
});

test("child's pose media is attached to the child's pose recommendation", () => {
  const media = getStretchMediaForStretch("Child's pose - Hold for 30-45 seconds");
  assert.match(media?.src ?? "", /workoutguru\.fit\/.*child-pose-male-video-exercise-guide-tips-2-1536x864\.jpg$/);
  assert.match(media?.alt ?? "", /child's pose/i);
});

test("neck tilt media is attached to the neck tilt recommendation", () => {
  const media = getStretchMediaForStretch("Neck tilt - Tilt ear toward shoulder, hold 20 seconds");
  assert.match(media?.src ?? "", /samarpanphysioclinic\.com\/.*Neck-tilt-side-to-side\.gif$/);
  assert.match(media?.alt ?? "", /neck tilt/i);
});

test("neck rotation media is attached to the neck rotation recommendation", () => {
  const media = getStretchMediaForStretch("Neck rotation - Look over each shoulder, hold 15 seconds");
  assert.match(media?.src ?? "", /fitnessprogramer\.com\/.*Rotating-Neck-Stretch\.gif$/);
  assert.match(media?.alt ?? "", /neck rotation/i);
});

test("chin tuck media is attached to the chin tuck recommendation", () => {
  const media = getStretchMediaForStretch("Chin tucks - 3 sets of 10 reps");
  assert.match(media?.src ?? "", /images\.ctfassets\.net\/.*\/CHIN_TUCK\.jpg$/);
  assert.match(media?.alt ?? "", /chin tucks/i);
});

test("neck flexion media is attached to the neck flexion recommendation", () => {
  const media = getStretchMediaForStretch("Neck flexion - Gently bring chin to chest, hold 20 seconds");
  assert.match(media?.src ?? "", /bodyworksprime\.com\/.*neck-flexion\.jpg$/);
  assert.match(media?.alt ?? "", /neck flexion/i);
});

test("knee-to-chest media is attached to the knee-to-chest recommendation", () => {
  const media = getStretchMediaForStretch("Knee to chest stretch - Hold each leg 30 seconds");
  assert.match(media?.src ?? "", /gymvisual\.com\/.*\/9145\.gif$/);
  assert.match(media?.alt ?? "", /knee-to-chest stretch/i);
});

test("cat-cow media is attached to the cat-cow recommendation", () => {
  const media = getStretchMediaForStretch("Cat-cow stretch - Flow between positions for 10 reps");
  assert.match(media?.src ?? "", /media\.tenor\.com\/.*\/cat-cow-stretch\.gif$/);
  assert.match(media?.alt ?? "", /cat-cow stretch/i);
});

test("piriformis media is attached to the piriformis recommendation", () => {
  const media = getStretchMediaForStretch("Piriformis stretch - Hold 30 seconds each side");
  assert.match(media?.src ?? "", /fitnessprogramer\.com\/.*Piriformis-Stretch\.gif$/);
  assert.match(media?.alt ?? "", /piriformis stretch/i);
});

test("pigeon pose media is attached to the pigeon pose recommendation", () => {
  const media = getStretchMediaForStretch("Pigeon pose - Hold 45 seconds each side");
  assert.match(media?.src ?? "", /liftmanual\.com\/.*pigeon-hip-stretch\.gif$/);
  assert.match(media?.alt ?? "", /pigeon pose/i);
});

test("hip flexor media is attached to the hip flexor recommendation", () => {
  const media = getStretchMediaForStretch("Hip flexor stretch - Lunge position, hold 30 seconds");
  assert.match(media?.src ?? "", /cdn\.jefit\.com\/.*\/908\.gif$/);
  assert.match(media?.alt ?? "", /hip flexor stretch/i);
});

test("butterfly media is attached to the butterfly recommendation", () => {
  const media = getStretchMediaForStretch("Butterfly stretch - Hold 30-45 seconds");
  assert.match(media?.src ?? "", /1\.bp\.blogspot\.com\/.*\/butterfly\.gif$/);
  assert.match(media?.alt ?? "", /butterfly stretch/i);
});

test("lying figure-4 media is attached to the lying figure-4 recommendation", () => {
  const media = getStretchMediaForStretch("Lying figure-4 stretch - Hold 30 seconds each side");
  assert.match(media?.src ?? "", /cdn-prod\.medicalnewstoday\.com\/.*figure-4-stretch\.gif$/);
  assert.match(media?.alt ?? "", /lying figure-4 stretch/i);
});

test("quad media is attached to the quad recommendation", () => {
  const media = getStretchMediaForStretch("Quad stretch - Pull foot to glute, hold 30 seconds");
  assert.match(media?.src ?? "", /spotebi\.com\/.*quad-stretch-exercise-illustration\.gif$/);
  assert.match(media?.alt ?? "", /quad stretch/i);
});

test("hamstring media is attached to the hamstring recommendation", () => {
  const media = getStretchMediaForStretch("Hamstring stretch - Bent knee, fold forward gently");
  assert.match(media?.src ?? "", /gymvisual\.com\/.*\/18338\.gif$/);
  assert.match(media?.alt ?? "", /hamstring stretch/i);
});

test("shoulder and shoulder-rotator selections share the swimmer's shoulder causes", () => {
  assert.equal(getCauseGuideForLocation("Shoulder")?.title, causeGuides.shoulder.title);
  assert.equal(getCauseGuideForLocation("Shoulder Rotator")?.title, causeGuides.shoulder.title);
});

test("cause lookup covers each documented swimmer pain area", () => {
  assert.equal(getCauseGuideForLocation("Knee")?.title, 'Knee ("Breaststroker\'s Knee")');
  assert.equal(getCauseGuideForLocation("Lower Back")?.title, "Lower back pain");
  assert.equal(getCauseGuideForLocation("Back")?.title, "Lower back pain");
  assert.equal(getCauseGuideForLocation("Neck")?.title, "Neck pain");
  assert.equal(getCauseGuideForLocation("Hip")?.title, "Hip injuries");
});

test("cause lookup returns null for locations without a documented guide", () => {
  assert.equal(getCauseGuideForLocation("Ankle"), null);
  assert.equal(getCauseGuideForLocation("Wrist"), null);
});
