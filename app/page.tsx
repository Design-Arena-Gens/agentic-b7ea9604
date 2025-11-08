import { Badge } from "@/components/Badge";
import { Section } from "@/components/Section";

const pillars = [
  {
    title: "Context Fusion",
    points: [
      "Encode LDOS-CoMoDa context fields (time, location, companions, weather, budget, season) into structured context vectors.",
      "Leverage a learned context ontology: nodes = primitives (time-of-day, venue-types), edges = compositional relations (e.g., workday ⊂ weekday).",
      "Use graph embeddings (Relational GNN or Poincaré) to capture hierarchy + similarity for unseen compositions."
    ]
  },
  {
    title: "Habit Dynamics",
    points: [
      "Represent habits as latent programs H = C ⊗ φ(B) where φ(B) aggregates behavior embeddings with repetition + reinforcement weights.",
      "Maintain per-user habit memory via exponential moving averages; reinforce with reward signals (ratings, dwell-time).",
      "Implement cross-context transfer with attention over habit programs conditioned on novel context queries."
    ]
  },
  {
    title: "Neuro-Symbolic Reasoning",
    points: [
      "Symbolic layer: probabilistic logic rules linking context atoms to candidate items with confidence scores.",
      "Neural layer: Transformer encoder (context + user profile) producing differentiable predicates for the symbolic layer.",
      "Joint training via contrastive loss + rule satisfaction regularizers to align neural representations with symbolic constraints."
    ]
  }
];

const evaluation = [
  {
    label: "CG-Generalization",
    content:
      "Split LDOS-CoMoDa by held-out composite contexts (e.g., `weekday + family + rain`). Train on primitives + seen compositions; test on unseen combos."
  },
  {
    label: "Habit Transfer",
    content:
      "Measure recommendation accuracy when user behavior is only observed in source contexts. Evaluate transfer to target contexts using NDCG@k, hit-rate."
  },
  {
    label: "Ablations",
    content:
      "Compare: (a) neural-only baseline, (b) symbolic-only matrix factorization with rules, (c) neuro-symbolic fusion, (d) fusion without habit programs."
  }
];

const stack = [
  { name: "Data Layer", tools: "DuckDB + Apache Arrow for local analytics; Prefect for ETL orchestration." },
  { name: "Feature Store", tools: "Feast (online/offline) with embeddings for contexts, habits, reinforcements." },
  { name: "Modeling", tools: "PyTorch Lightning workflow; PyG or DGL for GNN; DeepProbLog for differentiable logic." },
  { name: "Serving", tools: "FastAPI microservice exposing `/recommend` + `/explain`; Redis for low-latency feature cache." },
  { name: "Monitoring", tools: "Evidently AI for drift; Great Expectations for dataset validation; OpenTelemetry traces." }
];

const roadmap = [
  {
    phase: "1. Prototype Data Discipline",
    bullets: [
      "Profile LDOS-CoMoDa; normalize categorical levels; map to ontology primitives.",
      "Construct sessionized interaction logs; derive reward scores from rating (linear scale) + optional implicit signals."
    ]
  },
  {
    phase: "2. Habit Program Learner",
    bullets: [
      "Train behavior encoder (item metadata → embedding) using contrastive learning.",
      "Implement habit memory updates with gated recurrent unit per user to capture reinforcement + decay.",
      "Validate transfer: synthetic holdout contexts to ensure embeddings generalize."
    ]
  },
  {
    phase: "3. Neuro-Symbolic Fusion",
    bullets: [
      "Define rule templates: `IF context.has(weather=Rain) AND habit.prefers(ComfortFood) THEN boost(Restaurants.Soup)`.",
      "Integrate neural predicates as differentiable logits guiding rule confidences via DeepProbLog or Logic Tensor Network.",
      "Optimize multi-task loss = recommendation objective + rule satisfaction + habit consistency."
    ]
  },
  {
    phase: "4. Evaluation & Explainability",
    bullets: [
      "Run compositional generalization benchmark; log per-context metrics.",
      "Generate human-readable habit explanations: context path + supporting rules + habit weight.",
      "Deploy A/B test: compare CTR & dwell-time vs. baseline CF recommender."
    ]
  }
];

export default function Page() {
  return (
    <div className="space-y-12">
      <header className="flex flex-col gap-4 rounded-2xl bg-gradient-to-br from-primary/10 via-white to-accent/10 p-10 shadow-sm ring-1 ring-slate-100">
        <Badge label="Blueprint" />
        <h1 className="text-4xl font-bold text-ink">
          Neuro-Symbolic CARS with Compositional Habits
        </h1>
        <p className="text-lg text-slate-700">
          End-to-end strategy to model habits as context-conditioned behavioral programs, enabling
          compositional generalization on LDOS-CoMoDa and transferable recommendations across evolving
          situations.
        </p>
      </header>

      <Section title="Habit Equation Interpretation">
        <p>
          Operationalize <span className="font-semibold">Habits = Context × Behavior(Repetition + Reinforcement)</span>{" "}
          by maintaining dual memories:
        </p>
        <ul className="ml-4 list-disc space-y-2 text-slate-700">
          <li>
            <span className="font-medium text-ink">Context Tensor:</span> compositional encoding built from primitive
            facets (time, mood, social setting) using learnable embeddings and symbolic type constraints.
          </li>
          <li>
            <span className="font-medium text-ink">Behavior Capsule:</span> sequence encoder over interactions capturing
            repetition via decayed counts and positive reinforcement via reward-weighted attention.
          </li>
        </ul>
        <p>
          Habit scores emerge from tensor contraction {`H_c = ⟨Context_c, Behavior⟩`} plus symbolic rule priors,
          enabling extrapolation to unseen context compositions.
        </p>
      </Section>

      <Section title="System Pillars">
        <div className="grid gap-6 md:grid-cols-3">
          {pillars.map((pillar) => (
            <div key={pillar.title} className="rounded-xl border border-slate-200 bg-slate-50 p-6">
              <h3 className="mb-3 text-xl font-semibold text-accent">{pillar.title}</h3>
              <ul className="space-y-2 text-sm text-slate-700">
                {pillar.points.map((point) => (
                  <li key={point} className="leading-snug">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Minimal Training Loop Sketch">
        <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm text-slate-100">
{`for batch in dataloader:
    context_vec = context_encoder(batch.context_primitives)
    habit_state = habit_cell(batch.history, rewards=batch.reinforcement)
    rule_logits = symbolic_layer(context_vec, habit_state)

    neural_scores = scorer(context_vec, habit_state)
    fused_scores = fuse(neural_scores, rule_logits)

    loss = recommendation_loss(fused_scores, batch.targets)
    loss += lambda_rule * rule_violation(rule_logits)
    loss += lambda_habit * habit_consistency(habit_state)
    loss.backward()
    optimizer.step()`}
        </pre>
        <p>
          Deploy the symbolic layer with differentiable logic (e.g., Logic Tensor Networks) to keep gradients flowing
          from rule satisfaction terms into neural encoders.
        </p>
      </Section>

      <Section title="Evaluation Protocol">
        <div className="grid gap-4 md:grid-cols-3">
          {evaluation.map((item) => (
            <div key={item.label} className="rounded-xl border border-dashed border-primary/40 p-5">
              <h4 className="mb-2 font-semibold text-primary">{item.label}</h4>
              <p className="text-sm leading-relaxed">{item.content}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Reference Stack">
        <div className="space-y-3">
          {stack.map((layer) => (
            <div key={layer.name} className="flex flex-col rounded-lg border border-slate-200 bg-white/80 p-4 md:flex-row md:items-baseline md:gap-4">
              <span className="shrink-0 text-sm font-semibold uppercase tracking-wide text-slate-500">
                {layer.name}
              </span>
              <span className="text-sm text-slate-700">{layer.tools}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Execution Roadmap">
        <div className="space-y-6">
          {roadmap.map((block) => (
            <div key={block.phase} className="rounded-xl bg-gradient-to-r from-white via-slate-50 to-primary/10 p-6">
              <h4 className="mb-3 text-lg font-semibold text-ink">{block.phase}</h4>
              <ul className="ml-4 list-disc space-y-2 text-sm text-slate-700">
                {block.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Key Simplifications">
        <ul className="ml-4 list-disc space-y-2 text-slate-700">
          <li>Use LDOS-CoMoDa metadata as ontological primitives; extend incrementally when new contexts arise.</li>
          <li>
            Start with reward shaping from explicit ratings only; integrate implicit feedback once the pipeline is
            stable.
          </li>
          <li>
            Calibrate neuro-symbolic fusion weights via validation set to balance rule trustworthiness against neural
            flexibility.
          </li>
        </ul>
      </Section>
    </div>
  );
}
