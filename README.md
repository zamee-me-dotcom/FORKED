# AERIS Command

AERIS Command is a production-shaped digital twin HVAC control application. It combines a typed Next.js command interface with a non-React simulation core that models zones, airflow, SCADA tags, equipment behavior, fault propagation, and AI load redistribution.

## Architecture

1. Domain types live in `types/` and are shared by the simulation, store, hooks, and UI.
2. The simulation engine in `lib/` is framework-agnostic and owns all HVAC behavior.
3. `lib/eventBus.ts` publishes typed simulation events for later WebSocket or broker adapters.
4. Zustand in `store/` stores immutable snapshots and exposes command actions.
5. Hooks in `hooks/` orchestrate telemetry ticks, fault controls, and optimization controls.
6. React components in `components/` render state and dispatch commands only.
7. App Router integration lives in `app/`.
8. Existing Python services remain available as backend scaffolding for future API and edge integration.

## Folder Structure

```text
app/
  globals.css
  layout.tsx
  page.tsx
components/
  BuildingGraph.tsx
  CommandShell.tsx
  EquipmentPanel.tsx
  EventLog.tsx
  FaultPanel.tsx
  MetricRail.tsx
  ModeControls.tsx
  OptimizationPanel.tsx
  ScadaTable.tsx
  ZonePanel.tsx
hooks/
  useFaultControls.ts
  useOptimization.ts
  useTelemetry.ts
lib/
  equipmentSystem.ts
  eventBus.ts
  faultEngine.ts
  graph.ts
  math.ts
  optimizer.ts
  scadaLayer.ts
  seed.ts
  simulationEngine.ts
  thermalEngine.ts
store/
  aerisStore.ts
types/
  events.ts
  index.ts
  system.ts
backend/
  ...
edge_gateway/
  ...
```

## Implemented Subsystems

- System core: zones, equipment, sensors, controllers, tick loop, typed event bus.
- Digital twin: graph model with zone nodes and airflow edges.
- Thermal engine: `T_next = T_current + (heat_in - cooling_out) + neighbor_transfer`.
- Equipment system: chillers, pumps, fans, and valves with state, efficiency, and zone effects.
- SCADA layer: TT, PT, FV, and CH tags with value, health, drift, and override.
- Fault engine: compressor failure, airflow blockage, sensor drift, and graph propagation.
- AI optimization: load redistribution with human-readable decision explanations.
- Modes: NORMAL, FAULT, OPTIMIZE, and OVERRIDE each alter engine behavior.

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality Checks

```bash
npm run typecheck
npm run lint
```

The Python backend scaffold can still be validated with:

```bash
python -m venv .venv
. .venv/bin/activate
pip install -r requirements-dev.txt
pytest
```

## Extension Points

- Replace the in-process `EventBus` with a WebSocket adapter without changing React components.
- Persist `SimulationSnapshot` records behind the store actions for replay.
- Feed real telemetry into `SimulationEngine.tick()` by adding an input adapter in `lib/`.
- Map SCADA tags to backend tags through a protocol adapter while preserving typed UI contracts.
