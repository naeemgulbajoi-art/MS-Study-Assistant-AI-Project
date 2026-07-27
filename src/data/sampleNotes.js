export const SAMPLE_NOTES = [
  {
    id: 'cs-os',
    title: '💻 CS 301: Operating Systems & Process Scheduling',
    category: 'Computer Science',
    content: `OPERATING SYSTEMS: PROCESS SCHEDULING AND MEMORY MANAGEMENT

1. Process Lifecycle & States:
   - New: Process is being created.
   - Ready: Process is waiting to be assigned to a processor.
   - Running: Instructions are being executed by the CPU.
   - Waiting/Blocked: Process is waiting for an I/O event or signal completion.
   - Terminated: Process has finished execution.

2. CPU Scheduling Algorithms:
   - First-Come, First-Served (FCFS): Non-preemptive, simple, prone to Convoy Effect.
   - Shortest Job First (SJF): Optimal average waiting time, requires knowing CPU burst length in advance.
   - Round Robin (RR): Preemptive, uses fixed time quantum (e.g., 10-50ms). Excellent response time for multi-user systems.
   - Priority Scheduling: Assigns priority values. Danger of starvation, solved via Aging.

3. Virtual Memory & Paging:
   - Page Replacement Algorithms: FIFO, LRU (Least Recently Used), Optimal (Belady's Anomaly applies to FIFO).
   - Thrashing: High paging activity where CPU spends more time swapping pages than executing instructions. Caused by insufficient physical RAM allocation for process working sets.`
  },
  {
    id: 'bio-respiration',
    title: '🧬 BIO 210: Cellular Respiration & ATP Synthesis',
    category: 'Biology',
    content: `CELLULAR RESPIRATION & BIOENERGETICS

1. Overview:
   Cellular respiration is the biochemical pathway by which cells convert glucose into ATP energy in the presence of oxygen.
   Equation: C6H12O6 + 6O2 -> 6CO2 + 6H2O + ~30-32 ATP molecules.

2. Three Major Stages:
   A. Glycolysis (Cytoplasm):
      - Anaerobic process breaking 1 Glucose (6-carbon) into 2 Pyruvate (3-carbon).
      - Net Yield: 2 ATP, 2 NADH.

   B. Krebs Cycle / Citric Acid Cycle (Mitochondrial Matrix):
      - Pyruvate converted to Acetyl-CoA via Pyruvate Dehydrogenase complex.
      - Produces CO2, 2 ATP, 6 NADH, and 2 FADH2 per glucose molecule.

   C. Electron Transport Chain (ETC) & Oxidative Phosphorylation (Inner Mitochondrial Membrane):
      - Electrons transferred through Complexes I-IV to final electron acceptor (O2, forming H2O).
      - Proton gradient drives ATP Synthase rotor (Chemiosmosis).
      - Generates majority of cellular ATP (~26-28 ATP).`
  },
  {
    id: 'econ-markets',
    title: '📊 ECON 102: Market Structures & Pricing Power',
    category: 'Economics',
    content: `MICROECONOMICS: MARKET STRUCTURE ANALYSIS

1. Perfect Competition:
   - Large number of small firms producing homogeneous (identical) products.
   - Zero barriers to entry and exit; price takers (P = MR = MC).
   - Long-run economic profit equals zero.

2. Monopolistic Competition:
   - Many sellers with differentiated products (e.g., restaurants, clothing brands).
   - Low entry barriers, brand loyalty yields downward-sloping demand curve.

3. Oligopoly:
   - Few dominant firms (e.g., telecom, aircraft manufacturing).
   - Interdependence among firms; Game Theory applies (Prisoner's Dilemma, Nash Equilibrium).
   - Collusion and cartels (e.g., OPEC) boost short-run profits but face instability.

4. Pure Monopoly:
   - Single seller with absolute market power and high entry barriers (patents, natural monopoly scale).
   - Marginal Revenue is less than Price (MR < P). Deadweight loss occurs compared to competitive equilibrium.`
  },
  {
    id: 'pharm-mechanisms',
    title: '💊 PHARM 405: Receptors & Drug Kinetics',
    category: 'Pharmacology',
    content: `PHARMACOKINETICS (ADME) AND PHARMACODYNAMICS

1. ADME Principles:
   - Absorption: Bioavailability (F%) represents the fraction of unchanged drug reaching systemic circulation. IV route = 100% bioavailability.
   - Distribution: Volume of Distribution (Vd). High Vd implies high tissue binding.
   - Metabolism: Phase I (Cytochrome P450 oxidation/reduction) and Phase II (Conjugation, e.g., Glucuronidation).
   - Elimination: Half-life (t1/2) = (0.693 * Vd) / Clearance (CL). Takes ~4-5 half-lives to reach steady-state concentration.

2. Pharmacodynamics:
   - Agonist: Binds receptor and activates response (Full vs Partial Agonist).
   - Antagonist: Binds receptor without activation, blocking agonist effect (Competitive vs Non-competitive).
   - Therapeutic Index (TI) = TD50 / ED50. High TI indicate safer drugs (e.g., Penicillin), low TI require therapeutic drug monitoring (e.g., Warfarin, Digoxin).`
  }
];
