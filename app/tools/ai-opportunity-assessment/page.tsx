import type { Metadata } from "next";
import Link from "next/link";

import { AssessmentTool } from "@/components/tools/AssessmentTool";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { FAQAccordion } from "@/components/shared/FAQAccordion";
import { PageHero } from "@/components/shared/PageHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { founder } from "@/lib/data/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "AI Opportunity Assessment: Free Tool and Guide — DeosAI Labs",
  description:
    "What an AI opportunity assessment is, how to run one, and how to score use cases. Includes a free two-minute self-check with no sign-up.",
  path: "/tools/ai-opportunity-assessment",
});

const steps = [
  {
    title: "Pick one area of the business",
    text: "Choose a department or process where work is slow, repetitive or error-prone. A narrow scope gives answers you can act on.",
  },
  {
    title: "Map how the work happens now",
    text: "With the people who do it, write down the trigger, inputs, steps, systems, exceptions and who makes each decision.",
  },
  {
    title: "Measure the baseline",
    text: "Record how often the workflow runs, how long one run takes including waiting, and how often it needs rework. Without this you cannot show later that anything improved.",
  },
  {
    title: "List candidate opportunities",
    text: "Mark the steps where information is read, copied, sorted, drafted or searched for. Include fixes that need no AI, such as a simple rule or an integration.",
  },
  {
    title: "Score and rank them",
    text: "Rate each candidate on the criteria below, using the same scale for all, and note what you are unsure about.",
  },
  {
    title: "Choose a first project",
    text: "Pick one with clear value, reachable data, a named owner and a mistake cost you can live with. Agree how success will be measured before building.",
  },
];

const criteria = [
  { name: "Value", question: "How much time, cost or delay does this step cause?", high: "Frequent and slow" },
  { name: "Feasibility", question: "Can the task be described clearly and checked?", high: "Clear rules or examples exist" },
  { name: "Data access", question: "Can the system reach the information it needs?", high: "Available through an API, database or files" },
  { name: "Risk", question: "What happens if the output is wrong?", high: "Easy to catch and cheap to fix" },
  { name: "Ownership", question: "Who runs it and reviews the output?", high: "A named person who wants the change" },
];

const faqs = [
  {
    question: "What is the difference between an AI opportunity assessment and an AI readiness assessment?",
    answer:
      "An opportunity assessment asks where AI would help most and what to do first. A readiness assessment asks whether your data, systems, people and policies can support it. They overlap, and it makes sense to check readiness for the opportunities you rank highest.",
  },
  {
    question: "What should an AI opportunity assessment produce?",
    answer:
      "A short ranked list of opportunities, the baseline figures behind them, the risks and open questions, and one recommended first project with a way to measure it.",
  },
  {
    question: "How long does an AI opportunity assessment take?",
    answer:
      "The self-check on this page takes about two minutes. For larger engagements, DeosAI Labs typically plans one to two weeks of discovery and about one week of prioritization. Scope changes the timing.",
  },
  {
    question: "What does the AI Opportunity Assessment do?",
    answer:
      "It asks six questions about your industry, the area you want to improve, your biggest problem, where you are with AI, the systems involved and the outcome you care about. It then suggests the three DeosAI Labs services most relevant to your answers, with a suggested next step.",
  },
  {
    question: "How are the results worked out?",
    answer:
      "Each answer adds points to the services it relates to, using fixed rules. For example, naming scattered information points toward Enterprise Knowledge Systems, and having legacy systems points toward AI Platform Integration. The three services with the most points are shown. No AI model is used to generate the result.",
  },
  {
    question: "Is the result a technical audit?",
    answer:
      "No. It's a starting point based on your own answers. A discovery call looks at your actual workflows and systems and is where specific recommendations come from.",
  },
  {
    question: "Do I have to give my email to see the results?",
    answer:
      "No. The results show on the page straight away. You can optionally have a copy emailed to you.",
  },
];

export default function AssessmentPage() {
  return (
    <>
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Tools", href: "/tools" },
              { label: "AI Opportunity Assessment" },
            ]}
          />
        }
        eyebrow="Free tool"
        title="AI opportunity assessment: find where AI fits your business."
        description="An AI opportunity assessment is a structured review of how work is done today, to decide where AI is worth using and what to do first. Start with the six-question self-check below, then use the guide to run a fuller one."
      />

      <section className="border-t border-border py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <AssessmentTool />
        </div>
      </section>

      <section className="border-t border-border py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="Guide"
            title="How to run an AI opportunity assessment"
            description="Six steps you can follow with your own team. The aim is a decision about what to do first, not a long list of ideas."
          />
          <p className="mt-4 text-sm text-muted">
            By{" "}
            <a href={founder.profileUrl} rel="author noopener noreferrer" target="_blank" className="font-medium text-primary underline-offset-4 hover:underline">
              {founder.name}
            </a>
            , {founder.jobTitle}
          </p>
          <ol className="mt-10 space-y-6">
            {steps.map((step, index) => (
              <li key={step.title}>
                <h3 className="text-lg font-semibold text-foreground">
                  {index + 1}. {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
              </li>
            ))}
          </ol>

          <h2 className="mt-14 text-xl font-semibold tracking-tight text-foreground">How to score each opportunity</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Score each criterion from 1 to 5, where 5 is most favorable. Treat the total as a way to start the discussion. A serious risk or unreachable data can rule out a high scorer.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <caption className="sr-only">Criteria for scoring AI opportunities</caption>
              <thead>
                <tr className="border-b border-border text-foreground">
                  <th scope="col" className="py-3 pr-4 font-semibold">Criterion</th>
                  <th scope="col" className="py-3 pr-4 font-semibold">Question to ask</th>
                  <th scope="col" className="py-3 font-semibold">Scores high when</th>
                </tr>
              </thead>
              <tbody>
                {criteria.map((row) => (
                  <tr key={row.name} className="border-b border-border align-top">
                    <th scope="row" className="py-4 pr-4 font-medium text-foreground">{row.name}</th>
                    <td className="py-4 pr-4 text-muted">{row.question}</td>
                    <td className="py-4 text-muted">{row.high}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mt-14 text-xl font-semibold tracking-tight text-foreground">An illustrative example</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            This is a made-up case, not a client result. A team compares two ideas. Sorting incoming support emails scores 4 for value, 4 for feasibility, 5 for data access, 4 for risk and 4 for ownership: 21 of 25. Automatically approving refunds scores 4, 3, 3, 1 and 2: 13 of 25. The team starts with sorting emails, and refunds stay with a person.
          </p>

          <p className="mt-10 text-sm leading-relaxed text-muted">
            To go further, use the{" "}
            <Link href="/resources/workflow-mapping-template" className="font-medium text-primary underline-offset-4 hover:underline">
              workflow mapping template
            </Link>{" "}
            and the{" "}
            <Link href="/resources/ai-deployment-readiness-checklist" className="font-medium text-primary underline-offset-4 hover:underline">
              AI deployment readiness checklist
            </Link>
            , estimate savings with the{" "}
            <Link href="/tools/workflow-roi-calculator" className="font-medium text-primary underline-offset-4 hover:underline">
              workflow savings calculator
            </Link>
            , or see how we run{" "}
            <Link href="/services/ai-strategy-discovery" className="font-medium text-primary underline-offset-4 hover:underline">
              AI strategy and opportunity discovery
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-surface py-16 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <SectionHeading
            eyebrow="How it works"
            title="Simple rules, shown openly"
            description="Each answer adds points to the services it relates to. The three services with the most points are suggested. Nothing is generated by an AI model, and no answers are stored unless you ask for a copy by email."
          />
          <div className="mt-10">
            <FAQAccordion items={faqs} />
          </div>
        </div>
      </section>
    </>
  );
}
