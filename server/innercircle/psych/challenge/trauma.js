'use strict';

module.exports = [
  {
    c: "three-weeks-after-the-crash",
    topic: "Three weeks after the crash",
    kind: "diagnosis",
    page: 960,
    exp: "p027_1",
    stem: "A passenger rescued from a serious crash 21 days ago has been unable to return to work since the second day. She reports recurrent involuntary images, frightening dreams, episodes of reliving the impact and severe distress at sirens. She cannot feel positive emotion, describes the room as unreal at times, avoids thinking about the event and refuses to travel on the road where it happened. She sleeps poorly, is constantly on guard and jumps at minor sounds. She remembers the rescue clearly. There was no head injury, intoxication or prior psychiatric syndrome. Which diagnosis best describes her condition today?",
    options: [
      "Acute stress disorder",
      "Post-traumatic stress disorder",
      "Adjustment disorder",
      "Specific phobia",
      "Depersonalization/derealization disorder"
    ],
    why: [
      "This typically requires symptoms lasting more than a month.",
      "This fits a clinically important response that falls short of another syndrome.",
      "This typically involves a circumscribed cue without diffuse re-experiencing.",
      "This fits when detachment is the primary independent syndrome."
    ],
    steps: [
      "Confirm direct traumatic exposure.",
      "Count symptoms across domains.",
      "Place the illness inside the three-day to one-month window."
    ],
    noise: [
      "Clear recall of the rescue does not exclude this diagnosis because amnesia is optional."
    ],
    near: 1,
    closest: "The symptom pattern resembles PTSD but the duration requirement has not been reached.",
    clue: "More than nine symptoms are present at day 21.",
    reason: "The patient has at least nine qualifying symptoms with impairment during the first month after trauma.",
    take: "Use elapsed time even when the trauma phenotype is striking."
  },
  {
    c: "checking-despite-reassurance",
    topic: "Checking despite reassurance",
    kind: "next-step",
    page: 959,
    exp: "p026_0",
    stem: "A junior accountant repeatedly checks sent emails because of intrusive doubts that a message contains an offensive phrase. She recognizes that her fear is excessive. Checking brings a few minutes of relief before the uncertainty returns. She spends three hours each evening reopening messages and now arrives late for work. A colleague has begun reading messages for her, which initially helped but now prompts repeated requests for confirmation. She prefers structured psychotherapy. There are no fixed delusions or real confidentiality concerns. Which treatment exercise most directly interrupts the process maintaining her symptoms?",
    options: [
      "Send an email without rechecking",
      "Have a colleague certify each message",
      "Avoid written communication entirely",
      "Explore recurring childhood relationship patterns",
      "Rehearse a discussion about work roles"
    ],
    why: [
      "A second review helps when there is a genuine professional safety requirement.",
      "Avoidance may be appropriate for a genuinely unsafe channel.",
      "This fits a psychodynamic formulation of interpersonal conflict.",
      "This fits interpersonal treatment focused on a role dispute."
    ],
    steps: [
      "Identify the intrusive doubt.",
      "Identify the relief that reinforces checking.",
      "Pair graded exposure with response prevention."
    ],
    noise: [
      "Good insight does not make compulsions easy to stop."
    ],
    near: 1,
    closest: "Delegating the check preserves reliance on reassurance even if the patient stops checking personally.",
    clue: "Each check provides short-lived relief and strengthens the next urge.",
    reason: "Exposure to uncertainty without the ritual allows learning that distress can decline without reassurance.",
    take: "Target both the trigger and the response that maintains fear."
  }
];
