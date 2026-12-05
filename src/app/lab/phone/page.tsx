import type { Metadata } from "next";
import { External } from "@/components/Doc";
import { About, interactiveFacts } from "@/components/lab/About";
import { StripDown } from "@/components/lab/phone/StripDown";
import techProcess from "@/assets/interactives/tech-brained-process.png";
import { Figure, Part } from "@/components/Portfolio";

export const metadata: Metadata = {
  title: "Tech-Brained",
  description:
    "An app with everything turned on, taken apart one piece at a time.",
  robots: { index: false },
};

export default function PhonePage() {
  return (
    <div className="space-y-8 pb-4">
      <header className="measure">
        <p className="eyebrow">
          Interactive
        </p>
        <h1 className="mt-3 text-4xl leading-tight sm:text-[2.75rem]">
          Tech-Brained
        </h1>
      </header>
      <StripDown />
      <About facts={interactiveFacts}>
        <Part title="Question">
          <p>
            What is each feature of a social app for, and what is it doing to
            the person using it?
          </p>
        </Part>
        <Part title="The idea">
          <p>
            Most people know their apps are designed to hold them, but not which
            piece does what. Here the app starts with everything on, and the
            person using it takes it apart. Each feature they switch off
            explains what it was for, what it does to you, and one thing you can
            do about it, with the study behind each claim. The twelve posts
            never change; only the form around them does.
          </p>
        </Part>
        <Part title="How it works">
          <p>
            Nine features can be switched off in any order: color, sound and
            buzz, pings, rewards, numbers, pushy words, autoplay, the algorithm,
            and endless scroll. The algorithm is real in a small way: it learns
            from what you linger on and what you like, and fills the feed with
            more of it. Now and then the piece asks how it feels. At the end,
            you choose what to put back, and can add your choices to an opt-in
            study of what people keep.
          </p>
        </Part>
        <Figure
          n={1}
          image={techProcess}
          alt="The first version of Tech-Brained beside the current one: the same phone, with a fixed list of features on the left and a panel of switches on the right."
          caption={
            <>
              First version and now. At first the features came off in a fixed
              order, and the piece asked how it felt after every step. Now any
              feature can be switched off or back on at any time, the piece
              checks in only now and then, and a measured finding is the first
              thing you read. The change hands the pace to the person using it.
            </>
          }
        />
        <Part title="Open question">
          <p>
            Once you know what a feature is for, does it pull on you any less?
          </p>
        </Part>
      </About>
      <footer className="measure border-t border-rule pt-4 text-sm text-ink-muted">
        <p>
          <span className="eyebrow">Related work.</span> Ben Grosser&apos;s{" "}
          <External href="https://bengrosser.com/projects/facebook-demetricator/">
            Demetricator
          </External>{" "}
          hides every number on a platform, and his{" "}
          <External href="https://bengrosser.com/projects/minus/">
            Minus
          </External>{" "}
          is a social network with a hundred posts per person, for life, and no
          counts, feed or endless scroll. Lyngs and colleagues{" "}
          <External href="https://doi.org/10.1145/3313831.3376672">
            removed Facebook&apos;s newsfeed
          </External>{" "}
          and studied what changed (CHI 2020). Here the pieces come off one at a
          time, so each one&apos;s purpose can be seen and felt on its own.
        </p>
      </footer>
    </div>
  );
}
