import type { FlowStep } from "@/components/Flow";

/** The relay between the humanoid and the workstation, one round trip. */
export const relayFlow: { caption: string; steps: FlowStep[] } = {
  caption:
    "One round trip. The laptop sends a frame and reads the latest command every 0.4 seconds. The model picks a new move when the last one is done.",
  steps: [
    { title: "Robot", text: "Serves its newest camera frame.", passes: "JPEG" },
    { title: "Laptop", text: "Keeps only the latest frame and the latest command.", passes: "TCP, JPEG and JSON" },
    { title: "Workstation", text: "Runs the model on the last eight frames, about 350 ms per call.", passes: "velocity, back through the laptop" },
    { title: "Built-in walker", text: "Booster's controller moves the legs." },
  ],
};
