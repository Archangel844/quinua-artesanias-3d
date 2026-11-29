import path from "node:path";
import { pathToFileURL } from "node:url";

const workspaceDir = "C:/Users/chave/Downloads/Prototipo de Plataforma web interactiva 3D - Quinua";
const skillDir = "C:/Users/chave/.codex/plugins/cache/openai-primary-runtime/presentations/26.1015.12040/skills/presentations";
const candidatePath = path.join(workspaceDir, "ppt-output/Quinua_3D_Design_Thinking_v4_draft.pptx");
const finalPath = path.join(workspaceDir, "ppt-output/Quinua_3D_Design_Thinking_v4.pptx");
const stagingDir = path.join(workspaceDir, ".ppt-build");
const { finalizePresentation } = await import(pathToFileURL(path.join(skillDir, "container_tools/artifact_tool_utils.mjs")).href);

const result = await finalizePresentation({
  explicitTotalSlideCount: 10,
  requiredNativeTableOwnerSlides: [],
  requiredNativeChartOwnerSlides: [],
  workspaceDir,
  candidatePath,
  finalPath,
  pythonExecutable: "C:/Users/chave/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe",
  integrityValidatorPath: path.join(skillDir, "container_tools/inspect_presentation_package_integrity.py"),
  layoutValidatorPath: path.join(skillDir, "container_tools/inspect_presentation_layout_geometry.py"),
  layoutArgs: ["--expected-slide-size-emu", "12192000,6858000", "--validate-bullet-geometry", "--validate-heading-fit"],
  fontPolicy: { basis: "design", families: ["Aptos"] },
  verifyArtifactToolImport: true,
  receiptPath: path.join(stagingDir, "Quinua_3D_Design_Thinking_v4.validation.json"),
});
console.log(JSON.stringify(result, null, 2));
