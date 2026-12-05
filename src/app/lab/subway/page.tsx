import type { Metadata } from "next";
import { External } from "@/components/Doc";
import { About, interactiveFacts } from "@/components/lab/About";
import statusProcess from "@/assets/interactives/status-update-process.png";
import { Figure, Part } from "@/components/Portfolio";
import { Subway } from "@/components/lab/subway/Subway";

export const metadata: Metadata = {
  title: "Status Update",
  description:
    "Meet the same person six ways, from a like to the seat across from them on the train. Guess how they are.",
  robots: { index: false },
};

export default function SubwayPage() {
  return (
    <div className="space-y-8">
      <header className="measure">
        <p className="eyebrow">
          Interactive
        </p>
        <h1 className="mt-3 text-4xl leading-tight sm:text-[2.75rem]">
          Status Update
        </h1>
      </header>
      <Subway />
      <About facts={interactiveFacts}>
        <Part title="Question">
          <p>
            How much of a person reaches us through each medium, and which cues
            do we trust when we read them?
          </p>
        </Part>
        <Part title="The idea">
          <p>
            We meet most people now through something: a like, a profile, a
            message. Status Update holds the person still and changes the
            medium. You meet the same stranger six ways, from a like at 2:14
            a.m. to sitting across from them on the train, and each time you
            guess how they are and say what told you.
          </p>
        </Part>
        <Part title="How it works">
          <p>
            There are three people, offered only as three names; you choose
            whom to meet first, and how many. Each is met through a like, a profile, a
            message, a call, a video call and the train. After each one you
            place your guess on a square, from low to bright and from calm to
            tense, and pick the cue you went by. Then you see how they really
            were, and how often the cues you trusted were worth trusting. With
            consent, guesses join a small study of how people read each other
            through different media.
          </p>
        </Part>
        <Figure
          n={1}
          image={statusProcess}
          alt="Three stages of Status Update, the first version above the current one: the like, the message thread, and the video call."
          caption={
            <>
              The same three moments, first and now: the like, the message, the
              video call. Each became closer to the real thing, a lock screen
              with the hour the like came, a thread with a date and a header, a
              video call with a room behind her and you in the corner, so the
              details became cues a player can go by.
            </>
          }
        />
        <Part title="Open question">
          <p>When does friction feel good?</p>
        </Part>
      </About>
      <footer className="measure border-t border-rule pt-4 text-sm text-ink-muted">
        <p>
          <span className="eyebrow">Related work.</span> Dünya Baradari&apos;s{" "}
          <External href="https://www.media.mit.edu/projects/ai-avatars-dating/overview/">
            AI avatars for dating
          </External>{" "}
          (Fluid Interfaces) compares how much of a person a profile, a
          dashboard and a voice avatar convey. Cassandra Lee&apos;s{" "}
          <External href="https://www.media.mit.edu/projects/closer-worlds/overview/">
            Closer Worlds
          </External>{" "}
          (Center for Constructive Communication) uses play to make opening up
          feel low-stakes when so much of our talk runs through screens. Here
          the medium itself is what you play with: one person, six channels, and
          the cue you trusted in each.
        </p>
      </footer>
    </div>
  );
}
