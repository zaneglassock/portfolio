/**
 * Pre-computed worked examples for the Steelman Lab.
 *
 * Each example shows the complete friction-first loop — a claim, a realistic
 * first-draft steelman with typical slippage, the critique of that draft, the
 * reconstructed opposing case, its load-bearing assumptions, and the
 * falsifiability prompt — so reviewers can inspect the instrument with zero
 * API calls.
 */
import type { SteelmanResult } from "./steelman";

export type SteelmanExample = {
  id: string;
  /** Short label for the quick-load pill. */
  label: string;
  theme: string;
  claim: string;
  sampleAttempt: string;
  result: SteelmanResult & { attemptAssessment: NonNullable<SteelmanResult["attemptAssessment"]> };
};

export const steelmanExamples: readonly SteelmanExample[] = [
  {
    id: "feeds",
    label: "Chronological vs. curated feeds",
    theme: "Platform governance",
    claim:
      "Platforms that function as a de facto public square should default to chronological feeds. Engagement-ranked curation systematically amplifies outrage and distorts citizens' picture of what their fellow citizens actually believe.",
    sampleAttempt:
      "People who defend algorithmic feeds say users like them and spend more time on the app, and that chronological feeds can be boring. Also platforms need engagement to make money, so curation helps the business. I guess some curation might surface good content, but it mostly rewards outrage.",
    result: {
      steelman:
        "A chronological feed is not neutral; it simply hands the ranking decision to whoever posts most often and at the right hour. In practice that rewards high-volume accounts, coordinated campaigns, and spam, while burying the infrequent poster with something genuinely worth hearing. At public-square scale, no one can read everything, so some selection always happens — the real question is whether it is designed and accountable or accidental and gameable.\n\nRanking can also be built around objectives other than raw engagement: down-weighting content that users report regretting, boosting posts that earn approval across otherwise divided audiences, or demoting repeat misinformation. Abandoning curation forfeits those levers entirely. And the evidence that chronological feeds reduce polarization is mixed; experimental switches have shifted what people see without clearly changing what they believe. A better-governed ranker, audited and adjustable by users, protects the public square more than a clock does.",
      coreAssumptions: [
        {
          kind: "causal premise",
          statement:
            "Ranking objectives can be decoupled from raw engagement in practice, not just in principle, and will stay decoupled under commercial pressure.",
        },
        {
          kind: "value",
          statement:
            "What matters for a public square is the quality and representativeness of exposure, not procedural neutrality in how posts are ordered.",
        },
        {
          kind: "priority",
          statement:
            "Resistance to spam and coordinated manipulation should outweigh the transparency and predictability a simple chronological rule provides.",
        },
      ],
      attemptAssessment: {
        captured: [
          "Correctly notes that some selection is unavoidable and that curation can surface valuable content.",
        ],
        slipped: [
          "Grounds the opposing view in user preference and revenue, motives its strongest advocates would not lead with — a quiet strawman.",
          "Ends by reasserting your own conclusion (\"it mostly rewards outrage\"), which concedes a softened version and then defeats it.",
          "Misses the core argument: chronological ordering is itself a ranking rule with its own manipulation and visibility biases.",
        ],
        summary:
          "This reads as your position with the other side's talking points attached. The strongest opponent does not defend engagement; they argue that chronology is a worse curator than a well-governed algorithm.",
      },
      frictionQuestion:
        "If an audited ranker optimizing for cross-partisan approval reduced measured affective polarization more than a chronological feed did, would you drop the chronological default — and what audit would you need to trust that result?",
    },
  },
  {
    id: "mediators",
    label: "AI mediators in political disagreement",
    theme: "Human–AI sensemaking",
    claim:
      "AI conversational agents should not be used to mediate polarized political disagreements between people. Delegating the work of understanding each other to a machine erodes the very capacities democratic deliberation depends on.",
    sampleAttempt:
      "Supporters think AI mediators could help people talk without yelling, since the AI is calm and neutral. It could summarize what each side thinks. It's efficient and can scale to lots of people. But I think it still risks making people lazy, even if it helps a little.",
    result: {
      steelman:
        "The relevant comparison is not between AI-mediated dialogue and some ideal of unassisted deliberation; it is between AI-mediated dialogue and what actually happens now, which for most people is no cross-cutting conversation at all, or conversation shaped by feeds and partisan media. Skilled human facilitation demonstrably helps people hear one another, but it is scarce and expensive. A well-designed agent can extend some of that scaffolding — reflecting back what was said, slowing escalation, surfacing shared concerns beneath opposing positions — to many more conversations.\n\nMediation need not mean substitution. An agent can be built to hand the work back: asking each person to restate the other's view before replying, flagging when a summary flattens a real disagreement, and stepping out once people engage directly. Capacities like perspective-taking are learned through practice; structured practice with support may build them faster than unstructured exposure that mostly confirms mutual contempt.",
      coreAssumptions: [
        {
          kind: "causal premise",
          statement:
            "Scaffolded practice with an agent transfers to unassisted conversation, rather than creating dependence on the scaffold.",
        },
        {
          kind: "priority",
          statement:
            "Increasing the number of cross-cutting conversations that happen at all matters more than the purity of how they happen.",
        },
        {
          kind: "value",
          statement:
            "Deliberative capacity is a skill to be cultivated by any effective means, not a practice whose worth depends on being unassisted.",
        },
      ],
      attemptAssessment: {
        captured: [
          "Identifies scale and de-escalation as real advantages.",
          "Recognizes that summarization is part of what such agents would do.",
        ],
        slipped: [
          "Frames the AI as \"neutral\", a premise serious proponents avoid and that is easy to knock down.",
          "Treats efficiency as the main value, when the strongest case is about building human capacity, not saving time.",
          "\"Even if it helps a little\" is concession-hedging: it grants a minimized version of the view in order to dismiss it.",
        ],
        summary:
          "You engaged the convenience argument rather than the capacity argument. The strongest proponent agrees deliberation is a human skill — and claims well-designed mediation trains it.",
      },
      frictionQuestion:
        "What observable result — for example, participants later holding unassisted cross-partisan conversations more often or more skillfully — would convince you that an AI mediator strengthened rather than eroded deliberative capacity?",
    },
  },
  {
    id: "neutrality",
    label: "Institutional neutrality in universities",
    theme: "Civic deliberation",
    claim:
      "Universities should adopt a policy of institutional neutrality and refrain from issuing official statements on contested political and moral controversies. The university's role is to host disagreement, not to resolve it on behalf of its members.",
    sampleAttempt:
      "Those against neutrality believe universities have a moral duty to speak out on injustice and that silence is complicity. Students and faculty want leadership to show they care. While I see that silence can feel cold, official statements usually pressure dissenters and are often just PR.",
    result: {
      steelman:
        "Neutrality is itself a stance, and rarely a consistent one. Universities already take institutional positions constantly — through investments, research priorities, admissions criteria, and partnerships — so a ban on statements governs only the most visible and accountable form of institutional speech, while leaving the consequential choices unexamined. Declaring neutrality on a controversy that bears directly on the institution's own mission or members can communicate a judgment just as loudly as a statement would.\n\nA university is also a community with obligations to its members, not only a venue. When events threaten the conditions of inquiry or the standing of particular members, a carefully reasoned collective voice can protect the very pluralism neutrality aims to secure. The remedy for statements that chill dissent is a principled, transparent standard for when and how an institution speaks — with explicit protection for members who disagree — rather than a blanket silence that is unevenly applied in practice.",
      coreAssumptions: [
        {
          kind: "causal premise",
          statement:
            "A clear, published standard for when to speak can be applied consistently enough to avoid the chilling effects neutrality is meant to prevent.",
        },
        {
          kind: "value",
          statement:
            "An institution has moral obligations to its members that can require speech, not merely a duty to remain an impartial host.",
        },
        {
          kind: "priority",
          statement:
            "Honesty about the institution's existing, implicit positions matters more than the appearance of impartiality that formal silence provides.",
        },
      ],
      attemptAssessment: {
        captured: [
          "Names moral duty as a central motivation, which proponents do invoke.",
          "Acknowledges that silence carries its own message.",
        ],
        slipped: [
          "\"Silence is complicity\" is the slogan version; the strongest case argues neutrality is inconsistent and incomplete, not merely cold.",
          "Attributing the view to students and faculty wanting reassurance recasts a principled argument as an emotional demand.",
          "The closing \"often just PR\" reasserts your own critique rather than finishing the opposing argument.",
        ],
        summary:
          "Your draft reconstructs the protest-sign version of the view. The serious opponent's case is structural: institutions already take positions, and a policy against speaking only hides them.",
      },
      frictionQuestion:
        "If evidence showed that institutions with neutrality policies took implicit positions (through investments, partnerships, or selective enforcement) as often as those that issue statements, would that change your view — and what would count as such evidence?",
    },
  },
];
