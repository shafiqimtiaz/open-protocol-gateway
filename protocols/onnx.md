---
id: "onnx"
name: "ONNX"
version: "1.23.2"
domain: "systems"
status: "stable"
intents:
  - "ml-models"
  - "model-interchange"
official_spec_url: "https://onnx.ai/"
schema_url: "https://onnx.ai/"
validator_cli: "python -c \"import onnx; onnx.checker.check_model(onnx.load('model.onnx'))\""
must_rules:
  - "MUST store the model as a ModelProto with an explicit ir_version (IR version 14 in ONNX 1.23) and explicit opset imports for every operator domain used."
  - "MUST use only operators defined in the declared ai.onnx opset version, with the exact semantics of that opset."
  - "MUST declare every graph input, output, and initializer with a concrete tensor element type and shape."
  - "MUST run onnx.checker.check_model on every exported model before shipping it to another runtime."
must_not_rules:
  - "MUST NOT place custom operators in the ai.onnx domain; custom operators belong in a separate named domain."
  - "MUST NOT mix an opset version with operators from a newer opset that the declared opset does not define."
  - "MUST NOT ship a model whose ir_version exceeds what the target runtime supports."
  - "MUST NOT leave tensor types or shapes unspecified and rely on the runtime to infer them."
---

# ONNX 1.23.2

The Open Neural Network Exchange format for representing machine learning models as portable computation graphs. Use it when a model trained in one framework must run in another framework or runtime.

```ts
import * as ort from "onnxruntime-node";

// Load a model exported to ONNX (IR version 14, ai.onnx opset 28) and run inference.
export async function runModel(modelPath: string, input: Float32Array): Promise<Float32Array> {
  const session = await ort.InferenceSession.create(modelPath);
  const tensor = new ort.Tensor("float32", input, [1, input.length]);
  const results = await session.run({ input: tensor });
  return results.output.data as Float32Array;
}

export const example = runModel;
```

## Sources / Citations

- Official spec: https://onnx.ai/
- Maintainer / standards body: LF AI & Data
- Version: 1.23.2
