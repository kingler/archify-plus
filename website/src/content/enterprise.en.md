# Enterprise models: ArchiMate, BPMN and UML from one model

<span id="answer" class="section-anchor" aria-hidden="true"></span>

## The short answer

Archify Enterprise keeps your elements and relationships in **one typed-JSON model** and draws them as many views: ArchiMate viewpoints, BPMN processes, and UML activity, state, sequence, use-case, class, component and deployment diagrams. Every view uses the same visual language, so an element looks the same wherever it appears.

From that same model it generates code and a delivery plan. It ships inside the Archify Skill from v3.3.0, in the `enterprise/` folder, and needs no dependencies beyond Node.js 18.

It is a modelling and generation layer, not a hosted repository or a drawing tool. You or your agent author the model; Archify validates it, draws it, and generates from it.

<span id="views" class="section-anchor" aria-hidden="true"></span>

## Nine view types over one repository

An element lives once in the model. A view places elements on a row and column grid, the same authored-grid contract as Archify's native diagrams, and draws every relationship whose two ends it places.

| View type | Use it for |
| --- | --- |
| `archimate` | Layered, application cooperation, motivation, technology and migration viewpoints |
| `bpmn` | Processes with lanes, events, typed tasks and gateways |
| `activity` | UML activities with decisions, forks and joins |
| `state` | State machines |
| `sequence` | Lifelines, messages and fragments |
| `usecase` | Actors, use cases and a system boundary |
| `class` | Classifiers with attributes, methods and multiplicities |
| `component` | Components, packages and their dependencies |
| `deployment` | Nodes, execution environments and artifacts |

The bundled example, an invented order-to-cash platform, has 100 elements and 14 views. All fourteen are below, drawn by the same renderer that ships in the Skill. Each follows the site's light or dark theme.

<figure class="ea-figure" data-view="cross_layer" data-view-type="archimate">
<div class="ea-figure-scroll"><img class="ea-figure-light" src="assets/enterprise/cross_layer-light.svg" alt="ArchiMate, layered viewpoint: how business, application and technology elements serve and realise each other." loading="lazy" decoding="async"><img class="ea-figure-dark" src="assets/enterprise/cross_layer-dark.svg" alt="ArchiMate, layered viewpoint: how business, application and technology elements serve and realise each other." loading="lazy" decoding="async"></div>
<figcaption><code>archimate</code> ArchiMate, layered viewpoint: how business, application and technology elements serve and realise each other. <a class="ea-figure-open ea-figure-light" href="assets/enterprise/cross_layer-light.svg">Open full size →</a><a class="ea-figure-open ea-figure-dark" href="assets/enterprise/cross_layer-dark.svg">Open full size →</a></figcaption>
</figure>

<figure class="ea-figure" data-view="app_cooperation" data-view-type="archimate">
<div class="ea-figure-scroll"><img class="ea-figure-light" src="assets/enterprise/app_cooperation-light.svg" alt="ArchiMate, application cooperation viewpoint: components, interfaces, events and the data they access." loading="lazy" decoding="async"><img class="ea-figure-dark" src="assets/enterprise/app_cooperation-dark.svg" alt="ArchiMate, application cooperation viewpoint: components, interfaces, events and the data they access." loading="lazy" decoding="async"></div>
<figcaption><code>archimate</code> ArchiMate, application cooperation viewpoint: components, interfaces, events and the data they access. <a class="ea-figure-open ea-figure-light" href="assets/enterprise/app_cooperation-light.svg">Open full size →</a><a class="ea-figure-open ea-figure-dark" href="assets/enterprise/app_cooperation-dark.svg">Open full size →</a></figcaption>
</figure>

<figure class="ea-figure" data-view="motivation" data-view-type="archimate">
<div class="ea-figure-scroll"><img class="ea-figure-light" src="assets/enterprise/motivation-light.svg" alt="ArchiMate, motivation viewpoint: stakeholder, driver, goal, outcome and requirements, down to the components that realise them." loading="lazy" decoding="async"><img class="ea-figure-dark" src="assets/enterprise/motivation-dark.svg" alt="ArchiMate, motivation viewpoint: stakeholder, driver, goal, outcome and requirements, down to the components that realise them." loading="lazy" decoding="async"></div>
<figcaption><code>archimate</code> ArchiMate, motivation viewpoint: stakeholder, driver, goal, outcome and requirements, down to the components that realise them. <a class="ea-figure-open ea-figure-light" href="assets/enterprise/motivation-light.svg">Open full size →</a><a class="ea-figure-open ea-figure-dark" href="assets/enterprise/motivation-dark.svg">Open full size →</a></figcaption>
</figure>

<figure class="ea-figure" data-view="business_process" data-view-type="archimate">
<div class="ea-figure-scroll"><img class="ea-figure-light" src="assets/enterprise/business_process-light.svg" alt="ArchiMate, business process cooperation viewpoint: a process, its parts, and the services and objects around it." loading="lazy" decoding="async"><img class="ea-figure-dark" src="assets/enterprise/business_process-dark.svg" alt="ArchiMate, business process cooperation viewpoint: a process, its parts, and the services and objects around it." loading="lazy" decoding="async"></div>
<figcaption><code>archimate</code> ArchiMate, business process cooperation viewpoint: a process, its parts, and the services and objects around it. <a class="ea-figure-open ea-figure-light" href="assets/enterprise/business_process-light.svg">Open full size →</a><a class="ea-figure-open ea-figure-dark" href="assets/enterprise/business_process-dark.svg">Open full size →</a></figcaption>
</figure>

<figure class="ea-figure" data-view="technology" data-view-type="archimate">
<div class="ea-figure-scroll"><img class="ea-figure-light" src="assets/enterprise/technology-light.svg" alt="ArchiMate, technology usage viewpoint: platform services and the software and nodes behind them." loading="lazy" decoding="async"><img class="ea-figure-dark" src="assets/enterprise/technology-dark.svg" alt="ArchiMate, technology usage viewpoint: platform services and the software and nodes behind them." loading="lazy" decoding="async"></div>
<figcaption><code>archimate</code> ArchiMate, technology usage viewpoint: platform services and the software and nodes behind them. <a class="ea-figure-open ea-figure-light" href="assets/enterprise/technology-light.svg">Open full size →</a><a class="ea-figure-open ea-figure-dark" href="assets/enterprise/technology-dark.svg">Open full size →</a></figcaption>
</figure>

<figure class="ea-figure" data-view="migration" data-view-type="archimate">
<div class="ea-figure-scroll"><img class="ea-figure-light" src="assets/enterprise/migration-light.svg" alt="ArchiMate, implementation and migration viewpoint: plateaus, a gap, work packages and a deliverable." loading="lazy" decoding="async"><img class="ea-figure-dark" src="assets/enterprise/migration-dark.svg" alt="ArchiMate, implementation and migration viewpoint: plateaus, a gap, work packages and a deliverable." loading="lazy" decoding="async"></div>
<figcaption><code>archimate</code> ArchiMate, implementation and migration viewpoint: plateaus, a gap, work packages and a deliverable. <a class="ea-figure-open ea-figure-light" href="assets/enterprise/migration-light.svg">Open full size →</a><a class="ea-figure-open ea-figure-dark" href="assets/enterprise/migration-dark.svg">Open full size →</a></figcaption>
</figure>

<figure class="ea-figure ea-wide" data-view="fulfilment_bpmn" data-view-type="bpmn">
<div class="ea-figure-scroll"><img class="ea-figure-light" src="assets/enterprise/fulfilment_bpmn-light.svg" alt="BPMN process with two lanes, typed tasks, an exclusive gateway and a parallel split and join." loading="lazy" decoding="async"><img class="ea-figure-dark" src="assets/enterprise/fulfilment_bpmn-dark.svg" alt="BPMN process with two lanes, typed tasks, an exclusive gateway and a parallel split and join." loading="lazy" decoding="async"></div>
<figcaption><code>bpmn</code> BPMN process with two lanes, typed tasks, an exclusive gateway and a parallel split and join. <a class="ea-figure-open ea-figure-light" href="assets/enterprise/fulfilment_bpmn-light.svg">Open full size →</a><a class="ea-figure-open ea-figure-dark" href="assets/enterprise/fulfilment_bpmn-dark.svg">Open full size →</a></figcaption>
</figure>

<figure class="ea-figure ea-wide" data-view="payment_activity" data-view-type="activity">
<div class="ea-figure-scroll"><img class="ea-figure-light" src="assets/enterprise/payment_activity-light.svg" alt="UML activity with a guarded decision, a merge, and a fork and join." loading="lazy" decoding="async"><img class="ea-figure-dark" src="assets/enterprise/payment_activity-dark.svg" alt="UML activity with a guarded decision, a merge, and a fork and join." loading="lazy" decoding="async"></div>
<figcaption><code>activity</code> UML activity with a guarded decision, a merge, and a fork and join. <a class="ea-figure-open ea-figure-light" href="assets/enterprise/payment_activity-light.svg">Open full size →</a><a class="ea-figure-open ea-figure-dark" href="assets/enterprise/payment_activity-dark.svg">Open full size →</a></figcaption>
</figure>

<figure class="ea-figure" data-view="order_states" data-view-type="state">
<div class="ea-figure-scroll"><img class="ea-figure-light" src="assets/enterprise/order_states-light.svg" alt="UML state machine for an order, from draft to shipped or cancelled." loading="lazy" decoding="async"><img class="ea-figure-dark" src="assets/enterprise/order_states-dark.svg" alt="UML state machine for an order, from draft to shipped or cancelled." loading="lazy" decoding="async"></div>
<figcaption><code>state</code> UML state machine for an order, from draft to shipped or cancelled. <a class="ea-figure-open ea-figure-light" href="assets/enterprise/order_states-light.svg">Open full size →</a><a class="ea-figure-open ea-figure-dark" href="assets/enterprise/order_states-dark.svg">Open full size →</a></figcaption>
</figure>

<figure class="ea-figure" data-view="checkout_sequence" data-view-type="sequence">
<div class="ea-figure-scroll"><img class="ea-figure-light" src="assets/enterprise/checkout_sequence-light.svg" alt="UML sequence with activations, a self-message, an asynchronous message and an alt fragment." loading="lazy" decoding="async"><img class="ea-figure-dark" src="assets/enterprise/checkout_sequence-dark.svg" alt="UML sequence with activations, a self-message, an asynchronous message and an alt fragment." loading="lazy" decoding="async"></div>
<figcaption><code>sequence</code> UML sequence with activations, a self-message, an asynchronous message and an alt fragment. <a class="ea-figure-open ea-figure-light" href="assets/enterprise/checkout_sequence-light.svg">Open full size →</a><a class="ea-figure-open ea-figure-dark" href="assets/enterprise/checkout_sequence-dark.svg">Open full size →</a></figcaption>
</figure>

<figure class="ea-figure" data-view="use_cases" data-view-type="usecase">
<div class="ea-figure-scroll"><img class="ea-figure-light" src="assets/enterprise/use_cases-light.svg" alt="UML use cases with three actors, include and extend, inside a system boundary." loading="lazy" decoding="async"><img class="ea-figure-dark" src="assets/enterprise/use_cases-dark.svg" alt="UML use cases with three actors, include and extend, inside a system boundary." loading="lazy" decoding="async"></div>
<figcaption><code>usecase</code> UML use cases with three actors, include and extend, inside a system boundary. <a class="ea-figure-open ea-figure-light" href="assets/enterprise/use_cases-light.svg">Open full size →</a><a class="ea-figure-open ea-figure-dark" href="assets/enterprise/use_cases-dark.svg">Open full size →</a></figcaption>
</figure>

<figure class="ea-figure ea-wide" data-view="domain_classes" data-view-type="class">
<div class="ea-figure-scroll"><img class="ea-figure-light" src="assets/enterprise/domain_classes-light.svg" alt="UML class diagram with entities, an interface, enumerations and multiplicities." loading="lazy" decoding="async"><img class="ea-figure-dark" src="assets/enterprise/domain_classes-dark.svg" alt="UML class diagram with entities, an interface, enumerations and multiplicities." loading="lazy" decoding="async"></div>
<figcaption><code>class</code> UML class diagram with entities, an interface, enumerations and multiplicities. <a class="ea-figure-open ea-figure-light" href="assets/enterprise/domain_classes-light.svg">Open full size →</a><a class="ea-figure-open ea-figure-dark" href="assets/enterprise/domain_classes-dark.svg">Open full size →</a></figcaption>
</figure>

<figure class="ea-figure" data-view="components" data-view-type="component">
<div class="ea-figure-scroll"><img class="ea-figure-light" src="assets/enterprise/components-light.svg" alt="UML components in a package, with dependencies and event flows." loading="lazy" decoding="async"><img class="ea-figure-dark" src="assets/enterprise/components-dark.svg" alt="UML components in a package, with dependencies and event flows." loading="lazy" decoding="async"></div>
<figcaption><code>component</code> UML components in a package, with dependencies and event flows. <a class="ea-figure-open ea-figure-light" href="assets/enterprise/components-light.svg">Open full size →</a><a class="ea-figure-open ea-figure-dark" href="assets/enterprise/components-dark.svg">Open full size →</a></figcaption>
</figure>

<figure class="ea-figure" data-view="deployment" data-view-type="deployment">
<div class="ea-figure-scroll"><img class="ea-figure-light" src="assets/enterprise/deployment-light.svg" alt="UML deployment: artifacts deployed to an execution environment." loading="lazy" decoding="async"><img class="ea-figure-dark" src="assets/enterprise/deployment-dark.svg" alt="UML deployment: artifacts deployed to an execution environment." loading="lazy" decoding="async"></div>
<figcaption><code>deployment</code> UML deployment: artifacts deployed to an execution environment. <a class="ea-figure-open ea-figure-light" href="assets/enterprise/deployment-light.svg">Open full size →</a><a class="ea-figure-open ea-figure-dark" href="assets/enterprise/deployment-dark.svg">Open full size →</a></figcaption>
</figure>

<span id="language" class="section-anchor" aria-hidden="true"></span>

## One visual language

One catalog gives every element kind and relationship kind its look, so a kind cannot drift between diagram types.

**Colour is the architecture layer.** The mapping follows the ArchiMate convention, expressed in Archify's fixed palette:

| Layer | Colour |
| --- | --- |
| Motivation | violet |
| Strategy | orange |
| Business | amber |
| Application | cyan |
| Technology | green |
| Implementation and migration | rose |
| Other, external actors | slate |

**Shape is the role.** Square corners mean active structure (who or what acts). Rounded corners mean behaviour (what is performed). A header rule means passive structure (what is acted on). Cut corners mean motivation (why). Classifiers show member compartments; events, gateways and bars carry control.

**A relationship kind owns its whole notation**, line style plus both markers. A realization is dashed with a hollow triangle in an ArchiMate view and in a class view alike. The repository tests check this for every relationship kind the example uses.

Dark, light and blueprint themes carry the same tokens as native Archify artifacts, and the tokens travel inside each exported SVG.

<span id="studio" class="section-anchor" aria-hidden="true"></span>

## Try the Studio

The Studio is a single self-contained page over the same model. It runs here in your browser: nothing is uploaded, and your edits stay in this browser's local storage.

<iframe class="studio-frame" src="enterprise-studio.html" title="Archify Enterprise Studio" loading="lazy"></iframe>

<p class="studio-open"><a href="enterprise-studio.html">Open the Studio in its own tab →</a></p>

- **Views** switches between the fourteen example views; press `/` to search elements and views.
- **Canvas:** drag to pan, scroll to zoom, select a node or relationship, drag a node to another grid cell. The composer at the bottom adds an element.
- **Details card:** shows what an element uses and what uses it. Rename, re-kind, document, connect or delete it there. A change applies everywhere the element appears.
- **Check** lists every problem the model check finds.
- **Code** and **Tasks** show what the model generates.
- **Model** is the typed JSON itself. Edit it and apply.
- **Run** steps a token through activity, BPMN and state views.

The Studio offers copy buttons, not file downloads. Use the command line to write files.

<span id="generate" class="section-anchor" aria-hidden="true"></span>

## What it generates

**Code.** TypeScript, Java and Python types from classifiers and their relationships. PostgreSQL DDL from entities, with keys derived from multiplicity. OpenAPI from application interfaces. State-machine tables from state views. BPMN 2.0 XML with diagram interchange, and the ArchiMate exchange format.

**Tasks.** A delivery plan grouped by TOGAF ADM phase. Each element becomes work with acceptance criteria, and order comes from the relationships already modelled: a consumer waits for what serves it, a requirement is verified after whatever realises it is built, and an artifact is deployed after its node exists. The plan exports as Markdown, CSV, JSON, or a GOAL agent program.

**Native Archify diagrams.** Class, sequence, state and architecture-shaped views compile to Archify's native typed JSON, so the existing renderers, Viewer and delivery checks apply to them. See the [agent diagramming guide](agent-diagrams.html) for that workflow.

<span id="cli" class="section-anchor" aria-hidden="true"></span>

## From the command line

Run these from the installed Skill folder:

```bash
node enterprise/bin/enterprise.mjs validate enterprise/examples/order-to-cash.enterprise.json
node enterprise/bin/enterprise.mjs build enterprise/examples/order-to-cash.enterprise.json --out enterprise-out
```

`build` writes one SVG per view, the generated code, the task plan, and the native typed JSON. `validate` reports problems with a stable code, the element concerned, and a supported fix; an invalid model writes nothing.

To ask your agent instead, [install Archify](start.html) and describe the model in plain words, for example: *"Model our ordering platform as an ArchiMate layered view and a BPMN fulfilment process, then generate the task plan."*

<span id="limits" class="section-anchor" aria-hidden="true"></span>

## Honest limits

- **Authored layout.** Views need rows and columns. There is no automatic layout.
- **No import.** It does not read existing BPMN, XMI or ArchiMate files.
- **Skeletons, not implementations.** Generated code has types, fields and method stubs, not method bodies.
- **Partly verified exports.** The generated BPMN opened in the bpmn.io viewer without warnings. The ArchiMate exchange file was checked only for well-formed XML, and the GOAL agent program has not been run through the GOAL toolchain. Verify those two in your own tool.
- **Delivery checks.** BPMN, activity and use-case views have no native Archify diagram type, so their SVGs do not pass through Archify's delivery checks. The compiled native diagrams do.
- **A model, not proof.** Like every Archify diagram, a view shows the facts its author supplied. It does not prove that a running system behaves that way.
